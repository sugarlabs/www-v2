import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import { DeveloperTestimonials } from '@/components/DeveloperTestimonials';
import DeveloperLinks from '@/components/DeveloperLinks';
import JoinToggle from '@/components/JoinToggle';

const JoinDevelopment = () => (
  <div className="bg-linear-to-b from-white to-rose-50/40 text-gray-800 dark:from-gray-900 dark:to-ember-900 dark:text-gray-200">
    <Header />
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col items-center justify-center px-4 py-6 sm:px-6 lg:px-8">
      <JoinToggle />

      {/* Getting Involved Section */}
      <div
        data-reveal
        className="mt-16 flex max-w-4xl flex-col items-center text-center md:mt-20"
      >
        <h2 className="font-[Caveat] text-4xl font-bold md:text-5xl dark:text-white">
          Before Beginning to Contribute
        </h2>

        <p className="mt-6 font-[Inter] text-base leading-relaxed text-gray-700 md:text-lg dark:text-gray-300">
          As a developer, whether you are just starting out or you've
          participated in other development before, there are a few things you
          need to know about our community. This page has important information
          on not just where to find the code, documentation, and how to reach
          us, but it also has information on our philosophy and a link to our
          Code of Conduct.
        </p>
      </div>

      {/* Testimonials Section */}
      <div className="mt-16 w-full">
        <DeveloperTestimonials />
      </div>

      {/* Important Links Section with Anchor */}
      <section className="w-full scroll-mt-20 py-16" id="links">
        <div className="mx-auto max-w-5xl">
          <div data-reveal className="mb-8 text-center">
            <span className="mb-4 inline-block rounded bg-red-100 px-2 py-0.5 text-sm font-semibold text-red-700 dark:bg-red-500/10 dark:text-red-300">
              Resources
            </span>
            <h2 className="mb-4 font-[Caveat] text-4xl font-bold md:text-5xl dark:text-white">
              Important Links for Developers
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-700 md:text-lg dark:text-gray-300">
              Essential resources for people interested in making development
              contributions to Sugar Labs
            </p>
          </div>

          <DeveloperLinks />
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default JoinDevelopment;
