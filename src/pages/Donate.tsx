import type { CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  IMPACT_STATS,
  FINANCIAL_FILINGS,
  donationData,
  Img,
} from '@/constants/Donation';
import Footer from '@/sections/Footer';
import Header from '@/sections/Header';

const Donate = () => {
  return (
    <>
      <Header />
      <div className="page-fade flow-root bg-white text-gray-800 dark:bg-gray-900 dark:text-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 font-sans mt-10 sm:mt-10 mb-10 sm:mb-16">
          {/* Hero Section */}
          <div className="flex flex-col md:flex-row gap-6 md:gap-10 mt-10">
            {/* Left Column with Heading and Buttons */}
            <div className="flex-1 order-2 md:order-1">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-6 sm:mb-8 leading-tight">
                Make a Lasting{' '}
                <span className="font-Caveat text-5xl font-extrabold text-red-500 sm:text-6xl dark:text-red-400">
                  Impact
                </span>{' '}
                in Education
              </h1>

              <p className="text-gray-700 dark:text-gray-300 mb-6 sm:mb-8 text-base sm:text-lg">
                A financial contribution to Sugar Labs is an investment in
                education. Your tax-deductible donation helps us create
                innovative tools for teaching and learning while mentoring
                budding developers from around the world.
              </p>

              <div className="flex flex-wrap gap-4 mb-6 sm:mb-8">
                <a
                  href={donationData.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded px-6 text-base font-semibold text-white shadow-sm transition-colors duration-150 sm:px-8 bg-green-600 hover:bg-green-700"
                >
                  Donate Now
                </a>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md text-xs sm:text-sm">
                <p className="text-gray-600 dark:text-gray-400">
                  Your donation is tax-deductible in the United States as Sugar
                  Labs is a registered 501(c)(3) nonprofit organization.
                </p>
              </div>
            </div>

            {/* Right Column with Image */}
            <div className="flex-1 order-1 md:order-2 mb-6 md:mb-0">
              <img
                src={Img[0]}
                alt="Children asking for donations"
                width={1920}
                height={1080}
                fetchPriority="high"
                className="w-full rounded-md shadow-sm object-cover object-center aspect-[4/3]"
              />
            </div>
          </div>

          {/* Impact Statement Section */}
          <div
            data-reveal
            className="my-10 sm:my-16 bg-linear-to-r from-blue-50 to-green-50 dark:from-gray-800 dark:to-gray-700 p-5 sm:p-8 rounded-md shadow-sm"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-center">
              Your Donation Directly Assists Our Mission
            </h2>

            <div className="prose prose-base sm:prose-lg max-w-none dark:text-gray-300">
              <p className="mb-4">
                Despite the fact that computers, and the software on those
                computers, run the way much of the world works, there still
                remains very little support in education, especially at the
                levels of primary and secondary schooling, to cultivate a
                computationally literate society. Despite initiatives, a mere
                "day of code," sometimes as little as "an hour of code," is
                woefully insufficient to instill computational literacy in a
                generation of young learners.
              </p>

              <p className="mb-4">
                Sugar Labs, as an organization, and the suite of apps,
                curriculum, rubrics, and mentoring, is well poised to bridge the
                gap for many learners in the US and around the world - the gap
                between educational services provided and what youth need
                developmentally to succeed.
              </p>
            </div>
          </div>

          {/* Why Your Support Matters */}
          <div className="my-10 sm:my-16">
            <h2
              data-reveal
              className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center"
            >
              How Your Donation Makes a Difference
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
              {IMPACT_STATS.map((stat, index) => (
                <div
                  key={stat.title}
                  data-reveal
                  style={{ '--i': index } as CSSProperties}
                  className="bg-white dark:bg-gray-800 p-5 sm:p-6 rounded-md shadow-sm border border-gray-200 dark:border-gray-700"
                >
                  <div className="text-green-500 text-3xl sm:text-4xl font-bold mb-2 sm:mb-3">
                    {stat.value}
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2">
                    {stat.title}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mission Statement */}
          <div data-reveal className="my-10 sm:my-16">
            <div className="bg-gray-50 dark:bg-gray-800 p-5 sm:p-6 rounded-md shadow-sm border border-gray-100 dark:border-gray-700">
              <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 text-gray-800 dark:text-white">
                Our Mission
              </h2>
              <p className="text-gray-800 dark:text-gray-300 text-xs sm:text-sm leading-relaxed mb-5 sm:mb-6">
                Sugar Labs® is a US-based 501(c)(3) nonprofit organization with
                a global mission to create educational opportunities in
                technology to youth around the world. Volunteer mentors and
                contributors work together to develop activity- focused software
                for children. All software is developed with learning as the
                primary goal, necessitating the need for source code to be
                published publicly for study — worked upon openly within a
                community where students are invited to make contributions under
                guidance of experienced mentors.
              </p>

              <div className="mt-4 sm:mt-6">
                <a
                  href={donationData.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 font-medium inline-flex items-center text-sm sm:text-base"
                >
                  Help support our mission
                  <img src={Img[1]} alt="" className="h-4 w-4 ml-1" />
                </a>
              </div>
            </div>
          </div>

          {/* Financial Transparency Section */}
          <div
            data-reveal
            className="my-10 sm:my-16"
            id="financial-transparency"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center">
              Financial Transparency
            </h2>

            <div className="bg-white dark:bg-gray-800 p-5 sm:p-8 rounded-md shadow-sm border border-gray-200 dark:border-gray-700">
              <p className="mb-5 sm:mb-6 text-sm sm:text-base dark:text-gray-300">
                Sugar Labs is committed to full financial transparency. As a
                501(c)(3) nonprofit organization, we make our tax filings
                available for public review.
              </p>

              <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 dark:text-white">
                Our 990 Tax Filings
              </h3>

              {/* The latest filing is a wide tile so the rest fill whole rows. */}
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                {FINANCIAL_FILINGS.map((filing, index) => (
                  <li
                    key={filing.year}
                    className={index === 0 ? 'col-span-2' : undefined}
                  >
                    <a
                      href={filing.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group relative flex h-full flex-col rounded-lg border p-4 transition-colors duration-200 hover:border-red-300 focus-visible:border-red-300 dark:hover:border-red-500/50 ${
                        index === 0
                          ? 'border-rose-200 bg-linear-to-br from-[#FDF4EC] to-[#F8DCCB] dark:border-gray-700/70 dark:from-ember-900 dark:to-gray-800/60'
                          : 'border-gray-200 bg-white dark:border-gray-700/70 dark:bg-gray-800/50'
                      }`}
                    >
                      <span className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 rounded bg-[#FBEFE4] px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-red-600 uppercase transition-colors duration-200 group-hover:bg-red-100 dark:bg-red-500/15 dark:text-red-400">
                          <img
                            src={Img[2]}
                            alt=""
                            width={12}
                            height={12}
                            className="h-3 w-3"
                          />
                          PDF
                        </span>
                        {index === 0 && (
                          <span className="text-[10px] font-semibold tracking-wider text-green-600 uppercase dark:text-green-400">
                            Latest
                          </span>
                        )}
                      </span>
                      <span className="mt-4 text-3xl font-bold text-gray-900 tabular-nums transition-colors duration-200 group-hover:text-red-600 dark:text-gray-100 dark:group-hover:text-red-400">
                        {filing.year}
                      </span>
                      <span className="mt-0.5 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                        Form 990-EZ
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-gray-300 transition-colors duration-200 group-hover:text-red-500 dark:text-gray-600"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="sr-only">(PDF, opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-6 sm:mt-8 p-3 sm:p-4 bg-gray-50 dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600">
                <h4 className="font-medium mb-2 text-sm sm:text-base dark:text-white">
                  Note about 2018 and earlier
                </h4>
                <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-400">
                  Sugar Labs Inc. received its 501(c)(3) nonprofit status in
                  2020. Before 2019, Sugar Labs was a member organization under
                  Software Freedom Conservancy. To view our archived financial
                  data from before 2019, please visit:{' '}
                  <a
                    href="https://wiki.sugarlabs.org/go/Finance"
                    className="link-underline [overflow-wrap:anywhere] text-brand-600 dark:text-brand-300"
                  >
                    https://wiki.sugarlabs.org/go/Finance
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Donation Section */}
          <div
            data-reveal
            className="my-10 sm:my-16 bg-green-50 dark:bg-green-500/10 p-5 sm:p-8 rounded-md shadow-sm"
            id="donate-section"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-center">
              Support Our Mission Today
            </h2>

            <p className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 text-sm sm:text-base dark:text-gray-300">
              Financial contributions to Sugar Labs helps us continue to create
              and maintain innovative tools for learning, as well as mentor
              youth at a critical point in their development. Your support makes
              a meaningful difference in the lives of children around the world.
            </p>

            <div className="flex justify-center gap-3 sm:gap-4 flex-wrap">
              <a
                href={donationData.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded px-6 text-base font-semibold text-white shadow-sm transition-colors duration-150 sm:px-8 bg-green-600 hover:bg-green-700"
              >
                Make a One-Time Donation
              </a>
              <a
                href={donationData.urlMonth}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded px-6 text-base font-semibold text-white shadow-sm transition-colors duration-150 sm:px-8 bg-blue-600 hover:bg-blue-700"
              >
                Become a Monthly Supporter
              </a>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Donate;
