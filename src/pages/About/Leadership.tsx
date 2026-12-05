import type { CSSProperties } from 'react';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import DirectorCard from '@/components/DirectorCard';
import {
  boardMembers,
  otherLeaders,
  type Director,
} from '@/constants/Leadership';

/** Cards in rows of up to three; a short last row is centered. */
const DirectorGrid = ({ people }: { people: Director[] }) => (
  <ul className="flex flex-wrap justify-center gap-6 lg:gap-8">
    {people.map((director, index) => (
      <li
        key={director.id}
        data-reveal
        style={{ '--i': index } as CSSProperties}
        className="w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4rem)/3)]"
      >
        <DirectorCard director={director} />
      </li>
    ))}
  </ul>
);

const Leadership = () => {
  return (
    <div className="bg-white dark:bg-gray-900">
      <Header />
      <main className="page-fade bg-white px-4 py-16 sm:px-6 md:py-24 lg:px-8 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl">
          {/* Section header */}
          <div data-reveal className="mb-12 text-center md:mb-16">
            <h1 className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl dark:text-white">
              <span className="font-Pacifico text-red-500">Meet </span>
              Our Board of Directors
            </h1>

            <p className="mx-auto max-w-3xl text-lg text-gray-600 dark:text-gray-300">
              The Sugar Labs Board of Directors consists of{' '}
              {boardMembers.length} dedicated individuals who guide our
              organization's mission to provide educational tools for children
              worldwide. They bring diverse expertise in education, technology,
              and nonprofit leadership.
            </p>
          </div>

          <DirectorGrid people={boardMembers} />

          {otherLeaders.length > 0 && (
            <section
              aria-labelledby="other-leadership"
              className="mt-16 border-t border-gray-200 pt-12 md:mt-20 md:pt-16 dark:border-gray-700"
            >
              <h2
                id="other-leadership"
                data-reveal
                className="mb-10 text-center text-3xl font-bold text-gray-900 md:text-4xl dark:text-white"
              >
                Other <span className="text-red-500">Leadership</span>
              </h2>
              <DirectorGrid people={otherLeaders} />
            </section>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Leadership;
