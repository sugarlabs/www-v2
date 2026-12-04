import React from 'react';

interface NumberedCardProps {
  number: string;
  title: string;
  description: string;
  image?: string;
  borderColor: string;
  link?: string;
  /** Position in its grid; staggers the scroll reveal. */
  index?: number;
}

const NumberedCard: React.FC<NumberedCardProps> = ({
  number,
  title,
  description,
  image,
  borderColor,
  link,
  index = 0,
}) => {
  const style = {
    borderColor,
    '--i': index,
  } as React.CSSProperties;

  const className =
    'relative flex flex-col items-center text-center p-6 mt-6 rounded-md border-2 shadow-sm bg-white dark:bg-gray-800 no-underline';

  const body = (
    <>
      {/* Number Circle */}
      <div
        className="absolute -top-6 w-12 h-12 flex items-center justify-center rounded text-white text-xl font-bold"
        style={{ backgroundColor: borderColor }}
      >
        {number}
      </div>

      <h3 className="text-lg font-semibold mt-6 dark:text-white transition-colors duration-150 group-hover:text-brand-600 group-focus-visible:text-brand-600 dark:group-hover:text-brand-300 dark:group-focus-visible:text-brand-300">
        {title}
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mt-2">{description}</p>

      {image && (
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="w-full h-auto mt-4 rounded-md"
        />
      )}
    </>
  );

  return link ? (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      data-reveal
      className={`group ${className}`}
      style={style}
    >
      {body}
    </a>
  ) : (
    <div data-reveal className={className} style={style}>
      {body}
    </div>
  );
};

export default NumberedCard;
