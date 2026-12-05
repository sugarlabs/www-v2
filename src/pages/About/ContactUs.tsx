import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  AtSign,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { matrixLinks } from '@/constants/matrixLinks';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import { socialLinks } from '@/constants/Footer';

/** Wide clickable tile for a single contact value (phone, email). */
const ContactTile = ({
  href,
  icon,
  label,
  value,
  index,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  value: string;
  index: number;
}) => (
  <a
    href={href}
    data-reveal
    style={{ '--i': index } as CSSProperties}
    className="group flex items-center gap-5 rounded-xl border border-gray-200 bg-white p-6 transition-colors duration-200 hover:border-red-300 sm:p-7 md:col-span-2 dark:border-gray-700/70 dark:bg-gray-800/50 dark:hover:border-red-500/50"
  >
    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#FBEFE4] text-red-600 transition-colors duration-200 group-hover:bg-red-100 dark:bg-red-500/15 dark:text-red-400 dark:group-hover:bg-red-500/25">
      {icon}
    </span>
    <span className="min-w-0 flex-1">
      <span className="block text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
        {label}
      </span>
      <span className="mt-1 block truncate text-xl font-semibold text-gray-900 transition-colors duration-200 group-hover:text-red-600 sm:text-2xl dark:text-gray-100 dark:group-hover:text-red-400">
        {value}
      </span>
    </span>
    <ArrowUpRight
      className="h-5 w-5 shrink-0 text-gray-400 transition-colors duration-200 group-hover:text-red-500"
      aria-hidden="true"
    />
  </a>
);

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=2028+E+Ben+White+Blvd+STE+240+Austin+TX+78741';

const ContactUs = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      <Header />
      <main className="page-fade mx-auto flow-root w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="mx-auto my-8 flex max-w-5xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-left md:w-1/2 md:pr-8">
            <h1 className="text-4xl font-bold">Contact Us</h1>
            <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
              We'd love to hear from you. Reach out to our team and join our
              global community dedicated to bringing learning opportunities to
              children worldwide.
            </p>
          </div>

          <div className="flex justify-center md:w-1/2 md:justify-end">
            <img
              src="/assets/Images/contact-us.webp"
              alt="Contact Us Illustration"
              width={1080}
              height={719}
              fetchPriority="high"
              className="h-auto w-full max-w-xs md:max-w-[400px]"
            />
          </div>
        </section>

        <div className="mx-auto max-w-5xl">
          {/* Contact Methods */}
          <section className="my-16">
            <h2
              data-reveal
              className="text-center text-4xl font-bold text-gray-900 md:text-5xl dark:text-gray-100"
            >
              <span className="font-Pacifico text-red-500">Get In </span>
              Touch
            </h2>

            {/* Bento: tall address tile + two wide contact tiles */}
            <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-2">
              <div
                data-reveal
                className="flex flex-col rounded-xl border border-rose-200 bg-linear-to-br from-[#FDF4EC] to-[#F8DCCB] p-6 sm:p-7 md:row-span-2 dark:border-gray-700/70 dark:from-ember-900 dark:to-gray-800/60"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/80 text-red-600 dark:bg-red-500/15 dark:text-red-400">
                  <Mail className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="mt-6 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
                  By mail
                </span>
                <address className="mt-2 text-lg leading-relaxed text-gray-800 not-italic dark:text-gray-200">
                  <span className="font-Caveat text-3xl font-bold text-gray-900 dark:text-white">
                    Sugar Labs
                  </span>
                  <br />
                  2028 E Ben White Blvd
                  <br />
                  STE 240 PMB 1271
                  <br />
                  Austin, TX 78741
                  <br />
                  USA
                </address>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline mt-auto inline-flex items-center gap-1 self-start pt-6 text-sm font-medium text-red-600 dark:text-red-400"
                >
                  Open in Maps
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>

              <ContactTile
                index={1}
                href="tel:+16177024088"
                icon={<Phone className="h-6 w-6" aria-hidden="true" />}
                label="By phone"
                value="+1 (617) 702-4088"
              />
              <ContactTile
                index={2}
                href="mailto:info@sugarlabs.org"
                icon={<AtSign className="h-6 w-6" aria-hidden="true" />}
                label="By email"
                value="info@sugarlabs.org"
              />
            </div>
          </section>

          {/* Social Links */}
          <section data-reveal className="my-16">
            <h2 className="text-center text-4xl font-bold text-gray-900 md:text-5xl dark:text-gray-100">
              <span className="font-Pacifico text-red-500">Connect </span>
              With Our Community
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-center text-lg text-gray-600 dark:text-gray-400">
              Join our global community of educators, developers, and learners
              who are passionate about bringing educational software to children
              around the world.
            </p>

            <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {socialLinks.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full items-center gap-3 rounded-xl border border-gray-200 bg-white p-3 transition-colors duration-200 hover:border-red-300 focus-visible:border-red-300 sm:p-4 dark:border-gray-700/70 dark:bg-gray-800/50 dark:hover:border-red-500/50"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FBEFE4] transition-colors duration-200 group-hover:bg-red-100 dark:bg-white/10 dark:group-hover:bg-red-500/20">
                      <img
                        src={social.icon}
                        alt=""
                        width={20}
                        height={20}
                        className="h-5 w-5 brightness-0 dark:invert"
                      />
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm font-medium text-gray-800 transition-colors duration-200 group-hover:text-red-600 dark:text-gray-200 dark:group-hover:text-red-400">
                      {social.name}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-gray-300 transition-colors duration-200 group-hover:text-red-500 dark:text-gray-600"
                      aria-hidden="true"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* Matrix Chat: a chat-window card, matching the Matrix page */}
          <section data-reveal className="my-16">
            <div className="overflow-hidden rounded-xl bg-[#1c1c20] shadow-xl ring-1 shadow-black/10 ring-black/10 dark:ring-white/10">
              <div className="flex items-center gap-2 border-b border-white/5 bg-[#26262b] px-5 py-3">
                <span
                  aria-hidden="true"
                  className="h-3 w-3 rounded-full bg-[#ff5f57]"
                />
                <span
                  aria-hidden="true"
                  className="h-3 w-3 rounded-full bg-[#febc2e]"
                />
                <span
                  aria-hidden="true"
                  className="h-3 w-3 rounded-full bg-[#28c840]"
                />
                <span className="flex-1 text-center font-mono text-xs text-gray-400">
                  matrix.org
                </span>
              </div>
              <div className="flex flex-col gap-6 p-6 sm:p-8 md:flex-row md:items-center">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-400">
                  <MessageCircle className="h-7 w-7" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-Caveat text-4xl font-bold text-white">
                    Join our <span className="text-red-400">Matrix</span> chat
                  </h2>
                  <p className="mt-2 leading-relaxed text-gray-400">
                    Connect with our community in real time. Get help, share
                    ideas, and collaborate with fellow educators and developers.
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {matrixLinks.map((link) => (
                      <li key={link.id}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center rounded bg-white/5 px-2.5 py-1 font-mono text-xs text-gray-300 ring-1 ring-white/10 transition-colors duration-150 hover:bg-white/10 hover:text-white"
                        >
                          {decodeURIComponent(link.url.split('#/')[1] ?? '')}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  to="/contact-us/matrix"
                  className="inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start rounded bg-red-600 px-6 py-3 font-medium whitespace-nowrap text-white transition-colors duration-150 hover:bg-red-700 md:self-center dark:bg-red-500 dark:hover:bg-red-600"
                >
                  Join the chat
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactUs;
