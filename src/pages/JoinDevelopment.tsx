import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import { DeveloperTestimonials } from '@/components/DeveloperTestimonials';
import DeveloperLinks from '@/components/DeveloperLinks';
import JoinToggle from '@/components/JoinToggle';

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
            new here?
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
            of Conduct we all follow. You'll find all of it in the links below.
          </p>
        </div>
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
