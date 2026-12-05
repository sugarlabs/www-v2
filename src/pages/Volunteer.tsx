import type { CSSProperties } from 'react';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import JoinToggle from '@/components/JoinToggle';
import { roleCards } from '@/constants/VolunteerAndDev/RoleCards';
import groupimage from '/assets/Volunteer/volunteer-group.webp';
import { developerLinks } from '@/constants/VolunteerAndDev/Links';
import { Link } from 'react-router-dom';
import YouTubeEmbed from '@/components/ui/YouTubeEmbed';

const Volunteer = () => {
  const matrixLink =
    developerLinks.find((link) => link.name.includes('Matrix'))?.url ||
    'https://matrix.to/#/#sugar:matrix.org';
  const mailLink =
    developerLinks.find((link) => link.name.includes('Mailing'))?.url ||
    'https://lists.sugarlabs.org/';

  const handleGetInvolved = () => {
    const gettingInvolvedSection = document.getElementById('volunteer-cards');
    if (gettingInvolvedSection) {
      gettingInvolvedSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-white to-rose-50/40 dark:from-gray-900 dark:to-ember-900">
      <Header />
      <main className="page-fade mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-4 py-6 sm:px-6 lg:px-8">
        <JoinToggle />

        {/* Content Section */}
        <div className="mt-12 flex flex-col md:flex-row items-center gap-8 max-w-5xl">
          {/* Left Side Text */}
          <div className="max-w-lg text-center md:text-left">
            <h2 className="text-3xl font-bold md:text-4xl dark:text-gray-100">
              Become a <span className="text-red-500">Volunteer</span>
            </h2>
            <p className="text-base text-gray-700 md:text-lg dark:text-gray-300 mt-4">
              By bringing together people with diverse skills from around the
              globe to work toward our mission in education, volunteers in the
              Sugar Labs community have ample opportunities to grow their skills
              and learn from one another.
            </p>
            <button
              type="button"
              className="mt-6 min-h-11 cursor-pointer rounded bg-red-500 px-6 py-3 text-lg font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-red-600"
              onClick={handleGetInvolved}
            >
              Get Involved
            </button>
          </div>

          {/* Right Side Image */}
          <div className="w-full md:w-1/2 flex justify-center">
            <img
              src={groupimage}
              alt="Volunteers working together"
              width={1291}
              height={855}
              decoding="async"
              className="h-auto w-full max-w-md rounded-md shadow-sm"
            />
          </div>
        </div>

        {/* Getting Involved Section */}
        <div data-reveal className="mt-16 max-w-4xl text-center md:mt-20">
          <h2 className="text-4xl font-bold font-[Caveat] md:text-5xl dark:text-gray-100">
            Getting Involved as a Volunteer
          </h2>

          <p className="text-base text-gray-700 md:text-lg dark:text-gray-300 font-[Inter] mt-6 leading-relaxed">
            Sugar Labs is seeking volunteer assistance in the roles of
            education, communication, advocacy, research, and technical.
            Sustained, committed help in any of these areas will help us grow as
            an organization. If you are passionate or curious to learn more
            about any of these roles, and are able to commit the time necessary,
            then we encourage you to apply.
          </p>

          <p className="text-base text-gray-700 md:text-lg dark:text-gray-300 font-[Inter] mt-4 leading-relaxed">
            Send a notification of your interest to
            <a
              href="mailto:info@sugarlabs.org"
              className="text-brand-600 underline dark:text-brand-300"
            >
              {' '}
              info@sugarlabs.org
            </a>
            , including some information about yourself, what interests you
            about the volunteer role, and what experience/qualities make you a
            good candidate.
          </p>
        </div>

        {/* Volunteer Roles */}
        <div
          className="mt-16 w-full max-w-6xl scroll-mt-20"
          id="volunteer-cards"
        >
          <div data-reveal>
            <h2 className="text-4xl font-[Caveat] font-bold text-center md:text-5xl dark:text-gray-100">
              Volunteer Roles
            </h2>
          </div>

          {/* Role Cards */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {roleCards.map((role, index) => (
              <div
                key={role.title}
                data-reveal
                style={{ '--i': index } as CSSProperties}
                className="rounded-md border border-gray-200 bg-white p-6 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800"
              >
                <h3 className="text-2xl font-bold dark:text-white">
                  {role.title}
                </h3>
                <hr className="w-16 border-t-2 border-gray-400 dark:border-gray-500 mx-auto mt-2" />
                <p className="text-gray-700 dark:text-gray-200 mt-4">
                  {role.description}
                </p>
                <ul className="text-gray-600 dark:text-gray-300 text-left mt-3 space-y-2">
                  {role.points?.map((point) => (
                    <li key={point} className="flex items-start">
                      <span className="text-red-500 dark:text-red-400 font-bold mr-2">
                        •
                      </span>
                      <span className="dark:text-gray-200">{point}</span>
                    </li>
                  ))}
                </ul>
                {role.extra && (
                  <p className="text-gray-700 dark:text-gray-300 text-sm mt-3 break-words">
                    {role.extra}{' '}
                    {role.link && (
                      <a
                        href={role.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="[overflow-wrap:anywhere] text-brand-600 underline dark:text-brand-300"
                      >
                        {role.link}
                      </a>
                    )}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Get Involved Section */}
        <div data-reveal className="mt-16 max-w-4xl text-center md:mt-20">
          <h2 className="text-4xl font-bold font-[Caveat] md:text-5xl dark:text-gray-100">
            Ways to Get <span className="text-red-500">Involved</span>
          </h2>

          <p className="text-base text-gray-700 md:text-lg dark:text-gray-300 font-[Inter] mt-6 leading-relaxed">
            There are multiple ways to get involved, whether as a developer,
            educator, advocate, or communicator. Each role plays a vital part in
            helping us achieve our mission.
          </p>

          {/* Embedded YouTube Video */}
          <div className="mt-8 w-full flex justify-center">
            <div className="w-full max-w-3xl aspect-video">
              <YouTubeEmbed
                id="W5ZLFBZkE34"
                title="Ways to get involved with Sugar Labs"
              />
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div data-reveal className="mt-16 max-w-4xl text-center md:mt-20">
          <h2 className="text-4xl font-bold font-[Caveat] md:text-5xl dark:text-gray-100">
            Interested in Helping Out?
          </h2>

          <p className="text-base text-gray-700 md:text-lg dark:text-gray-300 font-[Inter] mt-6 leading-relaxed">
            Feel free to reach out to express your interest in volunteering via{' '}
            <a
              href={mailLink}
              className="link-underline text-brand-600 dark:text-brand-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              email
            </a>{' '}
            or{' '}
            <a
              href={matrixLink}
              className="link-underline text-brand-600 dark:text-brand-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              Matrix
            </a>
            . Alternatively, you may send{' '}
            <Link
              to="/contact-us"
              className="link-underline text-brand-600 dark:text-brand-300"
            >
              direct message
            </Link>{' '}
            to one of our social media channels.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Volunteer;
