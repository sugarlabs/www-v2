import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { renderContentWithLinks } from '@/utils/renderlinks-utils';
import { Slides } from '@/components/TryNow/ImageCarousel';
import type { steps } from '@/constants/TryNowData/bootableSoasData';

/** Shell command with a copy button; each block tracks its own state. */
const CommandBlock = ({ command }: { command: string }) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = () => {
    navigator.clipboard.writeText(command).then(() => {
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <div className="mt-4 flex items-stretch rounded-md border border-gray-700 bg-gray-900 text-left text-gray-100">
      <pre className="relative min-w-0 flex-1 overflow-x-auto px-4 py-3 font-mono text-sm">
        <code>{`$ ${command}`}</code>
      </pre>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? 'Copied' : 'Copy command'}
        className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center text-gray-400 transition-colors duration-150 hover:text-white"
      >
        {copied ? (
          <Check className="size-4" aria-hidden="true" />
        ) : (
          <Copy className="size-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
};

const StepsToUse = ({ heading, StepData }: steps) => (
  <section className="w-[90%] mx-auto py-8">
    <h2
      data-reveal
      className="text-2xl md:text-3xl font-bold text-center text-black dark:text-white mb-6"
    >
      {heading}
    </h2>

    <div
      data-reveal
      className="relative w-full sm:w-[80%] md:w-[70%] lg:w-[60%] mx-auto"
    >
      <Slides useKeyboardArrows>
        {StepData.map((step, index) => (
          <div key={index} className="relative text-center pb-14">
            <div className="text-lg font-semibold text-gray-600 dark:text-gray-400">
              Step {index + 1}
            </div>
            <h3 className="text-xl md:text-2xl font-semibold text-black dark:text-white mt-1">
              {step.title}
            </h3>
            <p
              className="text-gray-700 dark:text-gray-300 mt-2"
              // Trusted static constants; no sanitizing needed.
              dangerouslySetInnerHTML={{
                __html: renderContentWithLinks(step.description, step.links),
              }}
            />
            {step.commands && <CommandBlock command={step.commands} />}
            <img
              src={step.image}
              alt={step.title}
              loading="lazy"
              decoding="async"
              className="w-full h-auto mt-4 rounded-md shadow-md"
            />
          </div>
        ))}
      </Slides>
    </div>
  </section>
);

export default StepsToUse;
