import type React from 'react';
import { goals, sectionContent } from '@/constants/aboutUs/goals';

const GoalsSection = () => {
  return (
    <section
      id="goals"
      className="w-full bg-white py-16 md:py-24 dark:bg-gray-900"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div data-reveal className="mb-12 text-center md:mb-16">
          <h2 className="mb-4 text-3xl font-semibold tracking-tight text-gray-800 sm:text-4xl dark:text-gray-200">
            <span className="font-medium text-blue-900 dark:text-blue-400">
              {sectionContent.title.main}
            </span>{' '}
            <span className="font-medium text-red-600 dark:text-red-400">
              {sectionContent.title.highlight}
            </span>
          </h2>

          <p className="mx-auto max-w-3xl text-base text-gray-600 sm:text-lg dark:text-gray-300">
            {sectionContent.introduction}
          </p>
        </div>

        {/* Goals grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {goals.map((goal, i) => (
            <div
              key={goal.title}
              data-reveal
              style={{ '--i': i } as React.CSSProperties}
              className="rounded-md border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
            >
              {/* Goal number indicator */}
              <div className="mb-4 flex items-center">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                  {i + 1}
                </div>
                <div className="ml-3 h-px flex-grow bg-gray-100 dark:bg-gray-700" />
              </div>

              <h3 className="mb-3 text-lg font-semibold text-gray-800 dark:text-gray-200">
                {goal.title}
              </h3>
              <p className="leading-relaxed text-gray-600 dark:text-gray-300">
                {goal.description}
              </p>

              {goal.category && (
                <div className="mt-4 inline-block rounded bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                  {goal.category}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GoalsSection;
