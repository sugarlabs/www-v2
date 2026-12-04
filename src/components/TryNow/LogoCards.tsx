import type { CSSProperties } from 'react';

export interface LogoCard {
  logo: string;
  title: string;
  description?: string[];
  buttons?: { text: string; link: string }[];
  onClick?: () => void;
  selected?: boolean;
}

const LogoCards = ({ data }: { data: LogoCard[] }) => (
  <section className="w-[90%] mx-auto py-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
    {data.map((card, index) => (
      <div
        key={index}
        data-reveal
        style={{ '--i': index } as CSSProperties}
        className="bg-white dark:bg-gray-800 shadow-sm rounded-md p-6 flex flex-col items-center text-center border border-blue-500 dark:border-blue-400"
      >
        {/* Logo */}
        <div className="w-24 h-24 bg-yellow-300 flex items-center justify-center rounded-md">
          <img
            src={card.logo}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-12 h-12"
          />
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 mt-4">
          {card.title}
        </h3>

        <hr className="w-full my-3 border-gray-300 dark:border-gray-600" />

        {/* Description */}
        <ul className="text-gray-600 dark:text-gray-300 w-full text-sm leading-relaxed text-left list-disc pl-5 space-y-1.5 marker:text-blue-500">
          {card.description?.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>

        {/* Buttons */}
        {card.buttons && (
          <div className="mt-auto pt-5 flex w-full flex-col gap-2">
            {card.buttons.map((btn, i) => (
              <a
                key={i}
                href={btn.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center px-4 py-2 text-center bg-blue-600 text-white font-bold rounded shadow-sm hover:bg-blue-700 transition-colors duration-150"
              >
                {btn.text}
              </a>
            ))}
          </div>
        )}
      </div>
    ))}
  </section>
);

export default LogoCards;
