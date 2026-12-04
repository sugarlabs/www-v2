import { useId, useState, type ReactNode } from 'react';

type FAQItemProps = {
  question: string;
  answer: string;
};

const URL_PATTERN = /(https?:\/\/[^\s]+)/g;

/** Turns bare URLs in an answer into links, without injecting HTML. */
const linkify = (text: string): ReactNode[] =>
  text.split(URL_PATTERN).map((part, i) => {
    if (i % 2 === 0) return part;
    // Keep sentence punctuation outside the link.
    const url = part.replace(/[.,;:!?)]+$/, '');
    const trailing = part.slice(url.length);
    return (
      <span key={i}>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="break-words text-blue-600 underline hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
        >
          {url}
        </a>
        {trailing}
      </span>
    );
  });

const FAQItem = ({ question, answer }: FAQItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const id = useId();
  const buttonId = `${id}-button`;
  const panelId = `${id}-panel`;

  return (
    <div className="group/faq border-b border-gray-200 last:border-b-0 dark:border-gray-700">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((prev) => !prev)}
          className={`flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left text-base font-semibold transition-colors duration-150 focus-visible:outline-offset-[-2px] sm:text-lg ${
            isOpen
              ? 'text-red-600 dark:text-red-400'
              : 'text-gray-900 hover:text-red-600 dark:text-gray-100 dark:hover:text-red-400'
          }`}
        >
          <span className="flex-1">{question}</span>
          <svg
            className={`h-5 w-5 shrink-0 transition-transform duration-300 ease-out ${
              isOpen
                ? 'rotate-180 text-red-600 dark:text-red-400'
                : 'text-gray-500 dark:text-gray-400'
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </h3>
      {/* grid-rows 0fr -> 1fr animates to the content's natural height. */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 leading-relaxed text-gray-600 dark:text-gray-300">
            {linkify(answer)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FAQItem;
