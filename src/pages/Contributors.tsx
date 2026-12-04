import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { Search, Star, GitFork, Calendar, ExternalLink } from 'lucide-react';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import PageHeader from '@/components/ui/PageHeader';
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
const DEFAULT_REPO = 'musicblocks';

/** Thrown for any failed GitHub request; `rateLimited` drives the message. */
class GitHubError extends Error {
  constructor(
    message: string,
    readonly rateLimited = false,
  ) {
    super(message);
  }
}

// In-memory caches shared across visits to this page during the session, so
// re-selecting a repo never costs another request against the 60/hour limit.
const repoPageCache = new Map<number, Repository[]>();
const contributorCache = new Map<string, Contributor[]>();

const githubGet = async <T,>(url: string, signal: AbortSignal): Promise<T> => {
  const res = await fetch(url, {
    signal,
    headers: { Accept: 'application/vnd.github+json' },
  });
  // Empty repositories answer 204 with no body.
  if (res.status === 204) return [] as T;
  if (res.ok) return (await res.json()) as T;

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

const fetchRepoPage = async (page: number, signal: AbortSignal) => {
  const cached = repoPageCache.get(page);
  if (cached) return cached;
  const data = await githubGet<Repository[]>(
    `${API}/orgs/${ORG}/repos?per_page=${REPOS_PER_PAGE}&page=${page}&sort=updated&direction=desc`,
    signal,
  );
  repoPageCache.set(page, data);
  return data;
};

const fetchContributors = async (repo: string, signal: AbortSignal) => {
  const cached = contributorCache.get(repo);
  if (cached) return cached;
  const all: Contributor[] = [];
  for (let page = 1; ; page++) {
    const data = await githubGet<Contributor[]>(
      `${API}/repos/${ORG}/${repo}/contributors?per_page=${CONTRIBUTORS_PER_PAGE}&page=${page}`,
      signal,
    );
    all.push(...data);
    if (data.length < CONTRIBUTORS_PER_PAGE) break;
  }
  contributorCache.set(repo, all);
  return all;
};

const errorMessage = (err: unknown, fallback: string) =>
  err instanceof GitHubError && err.rateLimited ? err.message : fallback;

const isAbort = (err: unknown) =>
  err instanceof DOMException && err.name === 'AbortError';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

const inputClasses =
  'block min-h-11 w-full rounded border border-gray-300 bg-white py-2 pr-3 pl-10 text-sm text-gray-900 placeholder:text-gray-500 focus:border-brand-600 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-400 dark:focus:border-brand-400';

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

  const reposAbort = useRef<AbortController | null>(null);

  const loadRepos = useCallback(async (page: number) => {
    reposAbort.current?.abort();
    const controller = new AbortController();
    reposAbort.current = controller;
    setReposLoading(true);
    setReposError(null);
    try {
      const data = await fetchRepoPage(page, controller.signal);
      setRepos((prev) => (page === 1 ? data : [...prev, ...data]));
      setHasMoreRepos(data.length === REPOS_PER_PAGE);
      setNextPage(page + 1);
    } catch (err) {
      if (isAbort(err)) return;
      setReposError(
        errorMessage(err, 'Could not load repositories. Please try again.'),
      );
    } finally {
      if (!controller.signal.aborted) setReposLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRepos(1);
    return () => reposAbort.current?.abort();
  }, [loadRepos]);

  // The single place contributors are fetched: once per selected repo.
  useEffect(() => {
    const controller = new AbortController();
    setContributorSearch('');
    setContributorsError(null);
    setContributorsLoading(true);
    fetchContributors(selectedRepo, controller.signal)
      .then((data) => {
        setContributors(data);
        setContributorsLoading(false);
      })
      .catch((err: unknown) => {
        if (isAbort(err)) return;
        setContributors([]);
        setContributorsError(
          errorMessage(err, 'Could not load contributors. Please try again.'),
        );
        setContributorsLoading(false);
      });
    return () => controller.abort();
  }, [selectedRepo]);

  const filteredRepos = useMemo(() => {
    const q = repoSearch.trim().toLowerCase();
    if (!q) return repos;
    return repos.filter(
      (repo) =>
        repo.name.toLowerCase().includes(q) ||
        repo.description?.toLowerCase().includes(q),
    );
  }, [repos, repoSearch]);

  const filteredContributors = useMemo(() => {
    const q = contributorSearch.trim().toLowerCase();
    if (!q) return contributors;
    return contributors.filter((c) => c.login.toLowerCase().includes(q));
  }, [contributors, contributorSearch]);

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
      return <StatusMessage tone="error">{reposError}</StatusMessage>;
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
      <ul className="space-y-2">
        {filteredRepos.map((repo) => {
          const selected = repo.name === selectedRepo;
          return (
            <li key={repo.id}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => setSelectedRepo(repo.name)}
                className={cn(
                  'w-full rounded border p-3 text-left transition-colors duration-150',
                  selected
                    ? 'border-red-300 bg-red-50 dark:border-red-400 dark:bg-gray-700'
                    : 'border-transparent hover:bg-gray-50 dark:hover:bg-gray-700/60',
                )}
              >
                <span className="block font-semibold break-words text-gray-900 dark:text-gray-100">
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
      return <StatusMessage tone="error">{contributorsError}</StatusMessage>;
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
        {filteredContributors.map((contributor) => (
          <li key={contributor.id}>
            <a
              href={contributor.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className={cardClasses(
                true,
                'group flex h-full flex-col items-center p-4 text-center',
              )}
            >
              <img
                src={`${contributor.avatar_url}&s=128`}
                alt=""
                width={64}
                height={64}
                loading="lazy"
                decoding="async"
                className="h-16 w-16 rounded-full bg-gray-100 dark:bg-gray-700"
              />
              <span className="mt-3 w-full text-sm font-semibold [overflow-wrap:anywhere] text-gray-900 dark:text-gray-100 transition-colors duration-150 group-hover:text-brand-600 group-focus-visible:text-brand-600 dark:group-hover:text-brand-300 dark:group-focus-visible:text-brand-300">
                {contributor.login}
              </span>
              <span className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {contributor.contributions.toLocaleString()}{' '}
                {contributor.contributions === 1
                  ? 'contribution'
                  : 'contributions'}
              </span>
            </a>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFEF9] font-sans dark:bg-gray-900">
      <Header />
      <main className="flex-grow">
        <PageHeader
          className="bg-linear-to-b from-white to-rose-50/40 dark:from-gray-900 dark:to-ember-900"
          eyebrow="Community"
          title="Sugar Labs developers"
          description="Explore Sugar Labs repositories and their contributors. Browse our open source projects and discover the developers behind them."
        />

        <Section>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div
              data-reveal
              className={cardClasses(false, 'p-5 md:p-6 lg:col-span-5')}
            >
              <h2 className="text-xl font-bold tracking-tight text-gray-900 md:text-2xl dark:text-gray-100">
                Repositories
              </h2>
              <div className="mt-4">
                <SearchInput
                  label="Search repositories"
                  value={repoSearch}
                  onChange={setRepoSearch}
                />
              </div>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Showing {filteredRepos.length} of {repos.length} loaded
                repositories
              </p>
              <div className="mt-4 max-h-96 overflow-y-auto lg:max-h-[65vh]">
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
              className={cardClasses(false, 'p-5 md:p-6 lg:col-span-7')}
              aria-busy={contributorsLoading}
            >
              <h2 className="text-xl font-bold tracking-tight break-words text-gray-900 md:text-2xl dark:text-gray-100">
                Contributors to{' '}
                <a
                  href={selectedRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-brand-600 dark:text-brand-300"
                >
                  {selectedRepo}
                  <ExternalLink
                    className="ml-1 inline-block h-4 w-4 align-baseline"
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
                className="mt-2 text-sm text-gray-500 dark:text-gray-400"
                aria-live="polite"
              >
                {contributorsLoading
                  ? 'Loading contributors…'
                  : contributorSearch.trim()
                    ? `Showing ${filteredContributors.length} of ${contributors.length} contributors`
                    : `${contributors.length} contributors`}
              </p>
              <div className="mt-4 lg:max-h-[65vh] lg:overflow-y-auto">
                {renderContributors()}
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
};

export default Contributors;
