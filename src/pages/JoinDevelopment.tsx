import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  FolderGit2,
  HeartHandshake,
  MessagesSquare,
  type LucideIcon,
} from 'lucide-react';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import { DeveloperTestimonials } from '@/components/DeveloperTestimonials';
import DeveloperLinks from '@/components/DeveloperLinks';
import JoinToggle from '@/components/JoinToggle';

interface FirstStep {
  title: string;
  description: string;
  url: string;
  icon: LucideIcon;
}

const firstSteps: FirstStep[] = [
  {
    title: 'Read our Code of Conduct',
    description:
      'How we work together, and what you can expect from everyone in the community.',
    url: 'https://github.com/sugarlabs/sugar-docs/blob/master/src/CODE_OF_CONDUCT.md',
    icon: HeartHandshake,
  },
  {
    title: 'Find the code',
    description:
      'Every Sugar Labs project lives on GitHub. Browse the repositories, fork one and open an issue.',
    url: 'https://github.com/sugarlabs',
    icon: FolderGit2,
  },
  {
    title: 'Say hello',
    description:
      'Introduce yourself on Matrix and ask anything. Someone will point you in the right direction.',
    url: '/contact-us/matrix',
    icon: MessagesSquare,
  },
];

const stepClasses =
  'group flex h-full flex-col rounded-lg border border-gray-200 bg-white p-6 transition-colors duration-200 hover:border-red-300 focus-visible:border-red-300 dark:border-gray-700/70 dark:bg-gray-800/50 dark:hover:border-red-500/50';

const StepCard = ({ step, index }: { step: FirstStep; index: number }) => {
  const external = !step.url.startsWith('/');
  const Arrow = external ? ArrowUpRight : ArrowRight;
  const Icon = step.icon;
  const body: ReactNode = (
    <>
      <div className="flex items-start justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FBEFE4] text-[#975555] transition-colors duration-200 group-hover:bg-red-100 group-hover:text-red-600 dark:bg-[#EADBCD] dark:text-[#7a3f3f] dark:group-hover:bg-red-200">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="font-AnonymousPro text-sm text-gray-400 dark:text-gray-500">
          0{index + 1}
        </span>
      </div>
      <h3 className="mt-5 font-semibold text-gray-900 transition-colors duration-200 group-hover:text-red-600 md:text-lg dark:text-gray-100 dark:group-hover:text-red-400">
        {step.title}
      </h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
        {step.description}
      </p>
      <Arrow
        className="mt-5 h-[18px] w-[18px] text-gray-400 transition-colors duration-200 group-hover:text-red-500 dark:text-gray-500"
        aria-hidden="true"
      />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </>
  );

  return external ? (
    <a
      href={step.url}
      target="_blank"
      rel="noopener noreferrer"
      className={stepClasses}
    >
      {body}
    </a>
  ) : (
    <Link to={step.url} className={stepClasses}>
      {body}
    </Link>
  );
};

const JoinDevelopment = () => (
  <div className="bg-[#FFFEF9] text-gray-800 dark:bg-gray-900 dark:text-gray-200">
    <Header />
    <main className="min-h-screen">
      {/* Peach fade behind the JOIN hero, as on the other community pages. */}
      <div className="bg-linear-to-b from-[#FDF1E8] to-[#FFFEF9] pb-4 dark:from-ember-900 dark:to-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <JoinToggle />
        </div>
      </div>

      {/* Getting Involved Section */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 md:pt-16 lg:px-8">
        <div data-reveal className="mx-auto max-w-3xl text-center">
          <p className="font-AnonymousPro text-sm tracking-wide text-[#975555] md:text-base dark:text-[#E8B9A0]">
            new here? start with these
          </p>
          <h2 className="mt-2 text-gray-900 dark:text-white">
            <span className="mr-1 inline-block font-Pacifico text-4xl text-red-500 md:mr-2 md:text-5xl dark:text-red-400">
              Before
            </span>{' '}
            <span className="font-Caveat text-5xl font-bold md:text-6xl">
              you begin to contribute
            </span>
          </h2>
          <p className="mt-5 font-Roboto text-base leading-relaxed text-gray-600 md:text-lg dark:text-gray-400">
            Whether you are just starting out or have contributed to other
            projects before, there are a few things to know about our community:
            where the code and documentation live, how to reach us, and the Code
            of Conduct we all follow.
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {firstSteps.map((step, index) => (
            <li
              key={step.title}
              data-reveal
              style={{ '--i': index } as CSSProperties}
            >
              <StepCard step={step} index={index} />
            </li>
          ))}
        </ol>
      </section>

      {/* Testimonials Section */}
      <div className="mx-auto mt-20 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <DeveloperTestimonials />
      </div>

      {/* Important Links Section with Anchor */}
      <section
        className="mx-auto w-full max-w-5xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8"
        id="links"
      >
        <div data-reveal className="mb-2 text-center">
          <p className="font-AnonymousPro text-sm tracking-wide text-[#975555] md:text-base dark:text-[#E8B9A0]">
            resources
          </p>
          <h2 className="mt-2 text-gray-900 dark:text-white">
            <span className="mr-1 inline-block font-Pacifico text-4xl text-red-500 md:mr-2 md:text-5xl dark:text-red-400">
              Important
            </span>{' '}
            <span className="font-Caveat text-5xl font-bold md:text-6xl">
              links for developers
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-Roboto text-base text-gray-600 md:text-lg dark:text-gray-400">
            Essential resources for people interested in making development
            contributions to Sugar Labs
          </p>
        </div>

        <DeveloperLinks />
      </section>
    </main>

    <Footer />
  </div>
);

export default JoinDevelopment;
