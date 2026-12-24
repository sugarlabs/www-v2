import {
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { Search, Star, GitFork, Calendar, ExternalLink } from 'lucide-react';
import { preconnect } from 'react-dom';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { cardClasses } from '@/components/ui/styles';
import { cn } from '@/lib/utils';

interface Repository {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

interface Contributor {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  contributions: number;
}

const ORG = 'sugarlabs';
const API = 'https://api.github.com';
const REPOS_PER_PAGE = 30;
const CONTRIBUTORS_PER_PAGE = 100;
const DEFAULT_REPO = 'www-v2';

/** Thrown for any failed GitHub request; `rateLimited` drives the message. */
class GitHubError extends Error {
  constructor(
    message: string,
    readonly rateLimited = false,
  ) {
    super(message);
  }
}

/*
 * Caching. Anonymous visitors get only 60 GitHub requests an hour, so:
 * - results are kept in localStorage for an hour (only the fields we show),
 *   so reloads and return visits usually cost no requests at all;
 * - in-flight requests are shared, so a remount or a quick re-click reuses
 *   the request already on its way instead of starting another one.
 */
const CACHE_PREFIX = 'sl:gh:v1:';
const CACHE_TTL_MS = 60 * 60 * 1000;
const inFlight = new Map<string, Promise<unknown>>();

const readCache = <T,>(key: string): T | undefined => {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return undefined;
    const { at, data } = JSON.parse(raw) as { at: number; data: T };
    if (Date.now() - at < CACHE_TTL_MS) return data;
    localStorage.removeItem(CACHE_PREFIX + key);
  } catch {
    // Storage blocked or corrupt entry: treat as a miss.
  }
  return undefined;
};

const writeCache = (key: string, data: unknown) => {
  try {
    localStorage.setItem(
      CACHE_PREFIX + key,
      JSON.stringify({ at: Date.now(), data }),
    );
  } catch {
    // Quota full or storage blocked: the in-memory copy still works.
  }
};

/** Cached, de-duplicated loader: storage first, then a shared request. */
const cached = <T,>(key: string, load: () => Promise<T>): Promise<T> => {
  const hit = readCache<T>(key);
  if (hit) return Promise.resolve(hit);
  const pending = inFlight.get(key) as Promise<T> | undefined;
  if (pending) return pending;
  const request = load()
    .then((data) => {
      writeCache(key, data);
      return data;
    })
    .finally(() => inFlight.delete(key));
  inFlight.set(key, request);
  return request;
};

const githubGet = async <T,>(
  url: string,
): Promise<{ data: T; lastPage: number }> => {
  const res = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json' },
  });
  // Empty repositories answer 204 with no body.
  if (res.status === 204) return { data: [] as T, lastPage: 1 };
  if (res.ok) {
    const last = res.headers
      .get('link')
      ?.match(/[?&]page=(\d+)[^>]*>;\s*rel="last"/);
    return {
      data: (await res.json()) as T,
      lastPage: last ? Number(last[1]) : 1,
    };
  }

  if (
    (res.status === 403 || res.status === 429) &&
    res.headers.get('x-ratelimit-remaining') === '0'
  ) {
    const reset = Number(res.headers.get('x-ratelimit-reset'));
    const when = reset
      ? ` Try again after ${new Date(reset * 1000).toLocaleTimeString([], {
          hour: 'numeric',
          minute: '2-digit',
        })}.`
      : ' Please try again later.';
    throw new GitHubError(
      `GitHub's request limit for unauthenticated visitors (60 per hour) has been reached.${when}`,
      true,
    );
  }
  throw new GitHubError(`GitHub returned an error (${res.status}).`);
};

const toRepository = (r: Repository): Repository => ({
  id: r.id,
  name: r.name,
  html_url: r.html_url,
  description: r.description,
  stargazers_count: r.stargazers_count,
  forks_count: r.forks_count,
  updated_at: r.updated_at,
});

const toContributor = (c: Contributor): Contributor => ({
  login: c.login,
  id: c.id,
  avatar_url: c.avatar_url,
  html_url: c.html_url,
  contributions: c.contributions,
});

const fetchRepoPage = (page: number) =>
  cached(`repos:${page}`, async () => {
    const { data } = await githubGet<Repository[]>(
      `${API}/orgs/${ORG}/repos?per_page=${REPOS_PER_PAGE}&page=${page}&sort=updated&direction=desc`,
    );
    return data.map(toRepository);
  });

/** Page 1 tells us how many pages there are; the rest load in parallel. */
const fetchContributors = (repo: string) =>
  cached(`contributors:${repo}`, async () => {
    const url = (page: number) =>
      `${API}/repos/${ORG}/${repo}/contributors?per_page=${CONTRIBUTORS_PER_PAGE}&page=${page}`;
    const first = await githubGet<Contributor[]>(url(1));
    const rest = await Promise.all(
      Array.from({ length: first.lastPage - 1 }, (_, i) =>
        githubGet<Contributor[]>(url(i + 2)).then((r) => r.data),
      ),
    );
    return [first.data, ...rest].flat().map(toContributor);
  });

const errorMessage = (err: unknown, fallback: string) =>
  err instanceof GitHubError && err.rateLimited ? err.message : fallback;

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

/** Gold, silver and bronze for the top three contributors. */
const RANK_STYLES = [
  'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
  'bg-gray-200 text-gray-700 dark:bg-gray-600/50 dark:text-gray-200',
  'bg-orange-100 text-orange-800 dark:bg-orange-500/20 dark:text-orange-300',
];

/** Both panels share one height on desktop and scroll inside themselves. */
const PANEL = 'flex flex-col p-5 md:p-6 lg:h-[min(80vh,52rem)]';
// relative keeps sr-only labels inside the box (they would otherwise stretch
// the page); overscroll-contain stops the page scrolling once the list ends.
const SCROLL_AREA =
  'relative -mx-2 mt-4 max-h-[28rem] min-h-0 overflow-y-auto overscroll-contain px-2 pt-1 pb-2 lg:max-h-none lg:flex-1';

const inputClasses =
  'block min-h-11 w-full rounded border border-gray-300 bg-white py-2 pr-3 pl-10 text-sm text-gray-900 placeholder:text-gray-500 focus:border-red-400 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-400 dark:focus:border-red-400';

const SearchInput = ({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) => (
  <div className="relative">
    <Search
      className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400"
      aria-hidden="true"
    />
    <input
      type="search"
      aria-label={label}
      placeholder={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={inputClasses}
    />
  </div>
);

const StatusMessage = ({
  children,
  tone = 'muted',
}: {
  children: React.ReactNode;
  tone?: 'muted' | 'error';
}) => (
  <p
    role={tone === 'error' ? 'alert' : undefined}
    className={cn(
      'py-10 text-center text-sm',
      tone === 'error'
        ? 'text-red-600 dark:text-red-400'
        : 'text-gray-500 dark:text-gray-400',
    )}
  >
    {children}
  </p>
);

const Contributors = () => {
  const [repos, setRepos] = useState<Repository[]>([]);
  const [nextPage, setNextPage] = useState(1);
  const [hasMoreRepos, setHasMoreRepos] = useState(true);
  const [reposLoading, setReposLoading] = useState(false);
  const [reposError, setReposError] = useState<string | null>(null);
  const [repoSearch, setRepoSearch] = useState('');

  const [selectedRepo, setSelectedRepo] = useState(DEFAULT_REPO);
  const [contributors, setContributors] = useState<Contributor[]>([]);
  const [contributorsLoading, setContributorsLoading] = useState(true);
  const [contributorsError, setContributorsError] = useState<string | null>(
    null,
  );
  const [contributorSearch, setContributorSearch] = useState('');
  const [contributorAttempt, setContributorAttempt] = useState(0);

  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const loadRepos = useCallback(async (page: number) => {
    setReposLoading(true);
    setReposError(null);
    try {
      const data = await fetchRepoPage(page);
      if (!mounted.current) return;
      setRepos((prev) => (page === 1 ? data : [...prev, ...data]));
      setHasMoreRepos(data.length === REPOS_PER_PAGE);
      setNextPage(page + 1);
    } catch (err) {
      if (!mounted.current) return;
      setReposError(
        errorMessage(err, 'Could not load repositories. Please try again.'),
      );
    } finally {
      if (mounted.current) setReposLoading(false);
    }
  }, []);

  useEffect(() => {
    // Warm up the connections while the first requests are being made.
    preconnect('https://avatars.githubusercontent.com');
    loadRepos(1);
  }, [loadRepos]);

  // The request is shared and cached. Switching repos or retrying ignores
  // results from the preceding attempt.
  useEffect(() => {
    let current = true;
    setContributorsError(null);
    setContributorsLoading(true);
    fetchContributors(selectedRepo)
      .then((data) => {
        if (!current) return;
        setContributors(data);
        setContributorsLoading(false);
      })
      .catch((err: unknown) => {
        if (!current) return;
        setContributors([]);
        setContributorsError(
          errorMessage(err, 'Could not load contributors. Please try again.'),
        );
        setContributorsLoading(false);
      });
    return () => {
      current = false;
    };
  }, [selectedRepo, contributorAttempt]);

  // Typing stays responsive while long lists re-filter in the background.
  const repoQuery = useDeferredValue(repoSearch);
  const contributorQuery = useDeferredValue(contributorSearch);

  const filteredRepos = useMemo(() => {
    const q = repoQuery.trim().toLowerCase();
    if (!q) return repos;
    return repos.filter(
      (repo) =>
        repo.name.toLowerCase().includes(q) ||
        repo.description?.toLowerCase().includes(q),
    );
  }, [repos, repoQuery]);

  const filteredContributors = useMemo(() => {
    const q = contributorQuery.trim().toLowerCase();
    // Rank comes from the full list, so keep it before filtering.
    const ranked = contributors.map((contributor, rank) => ({
      contributor,
      rank,
    }));
    if (!q) return ranked;
    return ranked.filter(({ contributor }) =>
      contributor.login.toLowerCase().includes(q),
    );
  }, [contributors, contributorQuery]);

  const selectedRepoUrl =
    repos.find((repo) => repo.name === selectedRepo)?.html_url ??
    `https://github.com/${ORG}/${selectedRepo}`;

  const renderRepos = () => {
    if (repos.length === 0 && reposLoading) {
      return (
        <ul className="space-y-2" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <li
              key={i}
              className="h-20 animate-pulse rounded-md bg-gray-100 dark:bg-gray-700"
            />
          ))}
        </ul>
      );
    }
    if (repos.length === 0 && reposError) {
      return (
        <div className="text-center">
          <StatusMessage tone="error">{reposError}</StatusMessage>
          <Button variant="secondary" onClick={() => loadRepos(1)}>
            Retry loading repositories
          </Button>
        </div>
      );
    }
    if (filteredRepos.length === 0) {
      return (
        <StatusMessage>
          {repos.length === 0
            ? 'No repositories found.'
            : 'No repositories match your search.'}
        </StatusMessage>
      );
    }
    return (
      <ul className="space-y-1">
        {filteredRepos.map((repo) => {
          const selected = repo.name === selectedRepo;
          return (
            <li key={repo.id}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  if (selected) return;
                  setContributorSearch('');
                  setSelectedRepo(repo.name);
                }}
                className={cn(
                  'group relative w-full rounded-lg py-3 pr-3 pl-4 text-left transition-colors duration-150 focus-visible:outline-offset-[-2px]',
                  selected
                    ? 'bg-[#FDF1E8] dark:bg-ember-900/60'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-700/40',
                )}
              >
                <span
                  className={cn(
                    'block font-semibold break-words transition-colors duration-150',
                    selected
                      ? 'text-red-600 dark:text-red-400'
                      : 'text-gray-900 group-hover:text-red-600 dark:text-gray-100 dark:group-hover:text-red-400',
                  )}
                >
                  {repo.name}
                </span>
                <span className="mt-1 line-clamp-2 block text-sm text-gray-600 dark:text-gray-400">
                  {repo.description || 'No description'}
                </span>
                <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 dark:text-gray-400">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only">Stars:</span>
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only">Forks:</span>
                    {repo.forks_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only">Updated:</span>
                    {formatDate(repo.updated_at)}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    );
  };

  const renderContributors = () => {
    if (contributorsLoading) {
      return (
        <ul
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4"
          aria-hidden="true"
        >
          {Array.from({ length: 12 }, (_, i) => (
            <li
              key={i}
              className="h-36 animate-pulse rounded-md bg-gray-100 dark:bg-gray-700"
            />
          ))}
        </ul>
      );
    }
    if (contributorsError) {
      return (
        <div className="text-center">
          <StatusMessage tone="error">{contributorsError}</StatusMessage>
          <Button
            variant="secondary"
            onClick={() => setContributorAttempt((attempt) => attempt + 1)}
          >
            Retry loading contributors
          </Button>
        </div>
      );
    }
    if (filteredContributors.length === 0) {
      return (
        <StatusMessage>
          {contributors.length === 0
            ? 'No contributors found for this repository.'
            : 'No contributors match your search.'}
        </StatusMessage>
      );
    }
    // Long list: the whole grid fades in once loaded, not each avatar.
    return (
      <ul
        data-reveal
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4"
      >
        {filteredContributors.map(({ contributor, rank }) => {
          return (
            // content-visibility skips layout and paint for cards scrolled
            // out of the panel, which keeps 300+ cards cheap.
            <li
              key={contributor.id}
              className="[contain-intrinsic-size:auto_9.5rem] [content-visibility:auto]"
            >
              <a
                href={contributor.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col items-center rounded-lg border border-gray-200 bg-white p-4 text-center transition-colors duration-200 hover:border-red-300 focus-visible:border-red-300 dark:border-gray-700/70 dark:bg-gray-800/50 dark:hover:border-red-500/50"
              >
                {rank < 3 && (
                  <span
                    className={cn(
                      'absolute top-2 left-2 rounded px-1.5 py-0.5 text-[10px] font-bold tabular-nums',
                      RANK_STYLES[rank],
                    )}
                  >
                    #{rank + 1}
                  </span>
                )}
                <img
                  src={`${contributor.avatar_url}&s=128`}
                  alt=""
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="h-16 w-16 rounded-full bg-gray-100 ring-2 ring-white transition-shadow duration-200 group-hover:ring-red-200 dark:bg-gray-700 dark:ring-gray-800 dark:group-hover:ring-red-500/40"
                />
                <span className="mt-3 w-full text-sm font-semibold [overflow-wrap:anywhere] text-gray-900 transition-colors duration-200 group-hover:text-red-600 dark:text-gray-100 dark:group-hover:text-red-400">
                  {contributor.login}
                </span>
                <span className="mt-1.5 rounded-full bg-[#FBEFE4] px-2 py-0.5 text-xs font-medium text-[#975555] tabular-nums dark:bg-white/10 dark:text-gray-300">
                  {contributor.contributions.toLocaleString()}{' '}
                  {contributor.contributions === 1 ? 'commit' : 'commits'}
                </span>
                <span className="sr-only">(opens GitHub in a new tab)</span>
              </a>
            </li>
          );
        })}
      </ul>
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFEF9] font-sans dark:bg-gray-900">
      <Header />
      <main className="flex-grow">
        <header className="bg-linear-to-b from-[#FDF1E8] to-[#FFFEF9] dark:from-ember-900 dark:to-gray-900">
          <Container className="pt-14 pb-4 text-center md:pt-20 md:pb-6">
            <p className="font-AnonymousPro text-sm tracking-wide text-[#975555] md:text-base dark:text-[#E8B9A0]">
              github.com/{ORG}
            </p>
            <h1 className="mt-2 text-gray-900 dark:text-white">
              <span className="font-Pacifico text-5xl text-red-500 md:text-6xl dark:text-red-400">
                Meet
              </span>{' '}
              <span className="font-Caveat text-6xl font-bold md:text-7xl">
                the developers
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl font-Roboto text-base leading-relaxed text-gray-600 md:text-lg dark:text-gray-400">
              The people who write, review and maintain Sugar Labs software.
              Pick a repository to see everyone who has helped build it.
            </p>

            <div
              className={cn(
                'flex-col items-center gap-3 sm:flex-row sm:justify-center',
                // Nothing to show if GitHub failed: drop the row entirely.
                !contributorsLoading && contributors.length === 0
                  ? 'hidden'
                  : 'mt-8 flex min-h-12',
              )}
              aria-live="polite"
            >
              <div className="flex -space-x-3" aria-hidden="true">
                {(contributorsLoading
                  ? Array.from({ length: 7 }, () => null)
                  : contributors.slice(0, 7)
                ).map((c, i) =>
                  c ? (
                    <img
                      key={c.id}
                      src={`${c.avatar_url}&s=96`}
                      alt=""
                      width={44}
                      height={44}
                      decoding="async"
                      className="h-11 w-11 rounded-full bg-gray-100 ring-[3px] ring-[#FDF1E8] dark:bg-gray-700 dark:ring-ember-900"
                    />
                  ) : (
                    <span
                      key={i}
                      className="h-11 w-11 animate-pulse rounded-full bg-[#F5DDC8] ring-[3px] ring-[#FDF1E8] dark:bg-gray-700 dark:ring-ember-900"
                    />
                  ),
                )}
              </div>
              {!contributorsLoading && contributors.length > 0 && (
                <p className="font-Caveat text-2xl text-gray-700 md:text-3xl dark:text-gray-300">
                  {contributors.length.toLocaleString()}{' '}
                  {contributors.length === 1 ? 'person has' : 'people have'}{' '}
                  shaped{' '}
                  <span className="font-bold text-red-500 dark:text-red-400">
                    {selectedRepo}
                  </span>
                </p>
              )}
            </div>
          </Container>
        </header>

        <Section>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div
              data-reveal
              className={cardClasses(false, `${PANEL} lg:col-span-5`)}
            >
              <h2 className="font-Caveat text-4xl leading-none font-bold text-gray-900 dark:text-gray-100">
                Repositories
              </h2>
              <div className="mt-4">
                <SearchInput
                  label="Search repositories"
                  value={repoSearch}
                  onChange={setRepoSearch}
                />
              </div>
              <p className="mt-2 font-AnonymousPro text-sm text-gray-500 dark:text-gray-400">
                Showing {filteredRepos.length} of {repos.length} loaded
                repositories
              </p>
              <div className={SCROLL_AREA}>
                {renderRepos()}
                {repos.length > 0 && reposError && (
                  <StatusMessage tone="error">{reposError}</StatusMessage>
                )}
                {repos.length > 0 && hasMoreRepos && (
                  <div className="mt-4 flex justify-center">
                    <Button
                      variant="secondary"
                      onClick={() => loadRepos(nextPage)}
                      disabled={reposLoading}
                    >
                      {reposLoading ? 'Loading…' : 'Load more repositories'}
                    </Button>
                  </div>
                )}
              </div>
            </div>

            <div
              data-reveal
              style={{ '--i': 1 } as CSSProperties}
              className={cardClasses(false, `${PANEL} lg:col-span-7`)}
              aria-busy={contributorsLoading}
            >
              <h2 className="font-Caveat text-4xl leading-tight font-bold break-words text-gray-900 dark:text-gray-100">
                Contributors to{' '}
                <a
                  href={selectedRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/repo font-Pacifico text-2xl font-normal text-red-500 transition-colors duration-150 hover:text-red-600 md:text-3xl dark:text-red-400 dark:hover:text-red-300"
                >
                  {selectedRepo}
                  <ExternalLink
                    className="ml-1.5 inline-block h-4 w-4 align-middle text-gray-400 transition-colors duration-150 group-hover/repo:text-red-500"
                    aria-label="(opens GitHub)"
                  />
                </a>
              </h2>
              <div className="mt-4">
                <SearchInput
                  label="Search contributors"
                  value={contributorSearch}
                  onChange={setContributorSearch}
                />
              </div>
              <p
                className="mt-2 font-AnonymousPro text-sm text-gray-500 dark:text-gray-400"
                aria-live="polite"
              >
                {contributorsLoading
                  ? 'Loading contributors…'
                  : contributorSearch.trim()
                    ? `Showing ${filteredContributors.length} of ${contributors.length} contributors`
                    : `${contributors.length} contributors`}
              </p>
              <div className={SCROLL_AREA}>{renderContributors()}</div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
};

export default Contributors;
