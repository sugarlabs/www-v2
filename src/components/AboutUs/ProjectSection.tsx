import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { projects, projectsContent } from '@/constants/aboutUs/projects';

const linkClasses =
  'mt-auto inline-flex min-h-11 items-center gap-1 text-sm font-medium text-blue-600 transition-colors duration-150 hover:text-red-600 dark:text-blue-400 dark:hover:text-red-400';

const ChevronRight = () => (
  <svg
    className="h-4 w-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M9 5l7 7-7 7"
    />
  </svg>
);

const ExternalIcon = () => (
  <svg
    className="h-4 w-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
    />
  </svg>
);

const arrowClasses =
  'inline-flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white shadow-sm transition-colors duration-150 hover:bg-red-600 disabled:pointer-events-none disabled:bg-gray-200 disabled:text-gray-400 dark:bg-blue-500 dark:hover:bg-red-500 dark:disabled:bg-gray-700 dark:disabled:text-gray-500';

const ArrowIcon = ({ direction }: { direction: 'left' | 'right' }) => (
  <svg
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d={direction === 'left' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'}
    />
  </svg>
);

const ProjectsSection = () => {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateEdges = () => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    setAtEnd(end);
    const card = el.querySelector('li');
    const step = card ? card.clientWidth + 24 : el.clientWidth;
    setActiveIndex(
      end ? projects.length - 1 : Math.round(el.scrollLeft / step),
    );
  };

  useEffect(() => {
    updateEdges();
    window.addEventListener('resize', updateEdges, { passive: true });
    return () => window.removeEventListener('resize', updateEdges);
  }, []);

  /** Scroll by one card width (plus the gap). */
  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.querySelector('li');
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.clientWidth + 24), behavior: 'smooth' });
  };

  return (
    <section
      id={projectsContent.sectionId}
      className="w-full py-16 md:py-24 dark:bg-gray-900"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div data-reveal className="mb-12 text-center md:mb-16">
          <h2 className="mb-4 text-3xl font-semibold tracking-tight text-gray-800 sm:text-4xl dark:text-gray-200">
            <span className="font-medium text-blue-900 dark:text-blue-400">
              {projectsContent.title.prefix}
            </span>{' '}
            <span className="font-medium text-red-600 dark:text-red-400">
              {projectsContent.title.highlight}
            </span>
          </h2>

          {projectsContent.description && (
            <p className="mx-auto max-w-3xl text-base text-gray-600 sm:text-lg dark:text-gray-300">
              {projectsContent.description}
            </p>
          )}
        </div>

        {/* Projects: a swipeable row with arrow controls instead of
            "show more", so there's never a lone card or an empty gap. */}
        <ul
          ref={trackRef}
          data-reveal
          onScroll={updateEdges}
          aria-label="Projects"
          className="relative -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-6 overflow-x-auto scroll-smooth px-4 pb-4 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:-mx-8 lg:scroll-px-8 lg:px-8 [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((project) => (
            <li
              key={project.title}
              className="flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm sm:w-[calc(50%-0.75rem)] lg:w-[calc((100%-3rem)/3)] dark:border-gray-700 dark:bg-gray-800"
            >
              <div>
                <div className="flex h-48 w-full items-center justify-center bg-gray-50 p-6 dark:bg-gray-700">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              <div className="flex flex-grow flex-col p-6">
                <h3 className="mb-3 border-b border-gray-100 pb-2 text-lg font-semibold text-gray-800 dark:border-gray-700 dark:text-gray-200">
                  {project.title}
                </h3>

                <p className="mb-4 flex-grow text-base text-gray-600 dark:text-gray-300">
                  {project.description}
                </p>

                {project.tags && project.tags.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {project.link && (
                  <Link to={project.link} className={linkClasses}>
                    {projectsContent.ctaText}
                    <span className="sr-only">: {project.title}</span>
                    <ChevronRight />
                  </Link>
                )}

                {project.exlink && (
                  <a
                    href={project.exlink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClasses}
                  >
                    {projectsContent.ctaText}
                    <span className="sr-only">
                      : {project.title} (opens in a new tab)
                    </span>
                    <ExternalIcon />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>

        {/* Controls under the row: previous / position dots / next. */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            disabled={atStart}
            aria-label="Previous projects"
            className={arrowClasses}
          >
            <ArrowIcon direction="left" />
          </button>
          <div className="flex items-center gap-2" aria-hidden="true">
            {projects.map((project, i) => (
              <span
                key={project.title}
                className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                  i === activeIndex
                    ? 'w-6 bg-blue-600 dark:bg-blue-400'
                    : 'w-2 bg-gray-300 dark:bg-gray-600'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            disabled={atEnd}
            aria-label="More projects"
            className={arrowClasses}
          >
            <ArrowIcon direction="right" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
