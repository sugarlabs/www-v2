import React from 'react';
import { renderContentWithLinks } from '@/utils/renderlinks-utils';

interface ParagraphProps {
  title: string;
  content: string;
  button?: string | null;
  buttonLink?: string;
  links?: { text: string; url: string }[] | null;
}

// Content comes from trusted, static constants, so it is not sanitized.
const html = (text: string, links: ParagraphProps['links']) => ({
  __html: renderContentWithLinks(text, links),
});

const Paragraph: React.FC<ParagraphProps> = ({
  title,
  content,
  button,
  buttonLink = 'https://musicblocks.sugarlabs.org/',
  links,
}) => {
  const contentPoints = content.includes('\n')
    ? content.split('\n')
    : [content];

  return (
    <section data-reveal className="w-[90%] mx-auto text-center my-10">
      {/* Styled Title */}
      <h2 className="text-3xl sm:text-4xl font-semibold border-b-2 border-gray-300 dark:border-gray-600 inline-block pb-2 font-[Caveat] dark:text-white">
        {title}
      </h2>

      {/* Render Content as a List if Multiple Lines Exist */}
      {contentPoints.length > 1 ? (
        <ul className="text-gray-700 dark:text-gray-300 mt-4 list-disc list-inside text-left">
          {contentPoints.map((point, index) => (
            <li key={index} className="mb-2">
              <span dangerouslySetInnerHTML={html(point.trim(), links)} />
            </li>
          ))}
        </ul>
      ) : (
        <p
          className="text-gray-700 dark:text-gray-300 mt-4"
          dangerouslySetInnerHTML={html(content, links)}
        />
      )}

      {/* Conditional Button Rendering */}
      {button && (
        <a
          href={buttonLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-11 items-center bg-blue-600 text-white font-bold px-6 rounded shadow-sm hover:bg-blue-700 transition-colors duration-150"
        >
          {button}
        </a>
      )}
    </section>
  );
};

export default Paragraph;
