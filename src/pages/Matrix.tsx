import type { CSSProperties, ReactNode } from 'react';
import {
  ArrowUpRight,
  Building,
  Code,
  Globe,
  Lock,
  MessageCircle,
  Network,
  Terminal,
} from 'lucide-react';
import { matrixLinks } from '@/constants/matrixLinks';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import Container from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { buttonClasses } from '@/components/ui/styles';
import { cn } from '@/lib/utils';

const ICONS: Record<string, ReactNode> = {
  code: <Code className="h-5 w-5" aria-hidden="true" />,
  terminal: <Terminal className="h-5 w-5" aria-hidden="true" />,
  building: <Building className="h-5 w-5" aria-hidden="true" />,
  message: <MessageCircle className="h-5 w-5" aria-hidden="true" />,
};

/** "#sugar:matrix.org" from a matrix.to link. */
const roomAddress = (url: string) =>
  decodeURIComponent(url.split('#/')[1] ?? '');

/** One accent per room, echoing the site palette. */
const ROOM_ACCENTS = [
  'bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-400',
  'bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400',
  'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400',
  'bg-green-50 text-green-600 dark:bg-green-500/15 dark:text-green-400',
];

const features = [
  {
    icon: Globe,
    title: 'Open standard',
    text: 'An open source project publishing the Matrix standard and Apache-licensed reference implementations.',
  },
  {
    icon: Network,
    title: 'Decentralized',
    text: 'A global open federation of servers with no single point of control. Pick any homeserver you like.',
  },
  {
    icon: Lock,
    title: 'Secure and real-time',
    text: 'Messaging, calls and more over open APIs, with the full history and current state of every room.',
  },
];

const steps: {
  title: string;
  description: string;
  link?: { url: string; text: string };
}[] = [
  {
    title: 'Choose a client',
    description:
      'Element is the most popular Matrix client, on web, desktop, iOS and Android.',
    link: { url: 'https://element.io/get-started', text: 'Get Element' },
  },
  {
    title: 'Create an account',
    description:
      'Sign up on the matrix.org homeserver or any other public homeserver with a username and password.',
  },
  {
    title: 'Join our rooms',
    description:
      'Use the room links above, or search for the room addresses from inside your client.',
  },
  {
    title: 'Say hello',
    description:
      'Introduce yourself, ask questions and share what you know. Everyone started as a newcomer.',
  },
];

/** A small chat-client window listing the real rooms (decorative). */
const RoomsPreview = () => (
  <div
    aria-hidden="true"
    className="overflow-hidden rounded-lg bg-[#1c1c20] shadow-xl ring-1 shadow-black/10 ring-black/10 dark:ring-white/10"
  >
    <div className="flex items-center gap-2 border-b border-white/5 bg-[#26262b] px-4 py-3">
      <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
      <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
      <span className="h-3 w-3 rounded-full bg-[#28c840]" />
      <span className="flex-1 text-center font-mono text-xs text-gray-400">
        Sugar Labs on Matrix
      </span>
    </div>
    <ul className="divide-y divide-white/5">
      {matrixLinks.map((link, i) => (
        <li key={link.id} className="flex items-center gap-3 px-4 py-3">
          <span
            className={cn(
              'flex h-8 w-8 shrink-0 items-center justify-center rounded-md',
              ROOM_ACCENTS[i % ROOM_ACCENTS.length],
            )}
          >
            {ICONS[link.icon ?? 'message']}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium text-gray-100">
              {link.title}
            </span>
            <span className="block truncate font-mono text-xs text-gray-500">
              {roomAddress(link.url)}
            </span>
          </span>
          {i === 0 && (
            <span className="h-2 w-2 shrink-0 rounded-full bg-green-400" />
          )}
        </li>
      ))}
    </ul>
  </div>
);

const Matrix = () => (
  <div className="flex min-h-screen flex-col bg-white dark:bg-gray-900">
    <Header />
    <main className="flex-grow">
      {/* Hero */}
      <section className="bg-linear-to-b from-white via-rose-50/70 to-white py-14 md:py-20 dark:from-gray-900 dark:via-ember-900 dark:to-gray-900">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div data-reveal className="text-center lg:text-left">
            <p className="text-sm font-semibold tracking-wider text-red-600 uppercase dark:text-red-400">
              Community chat
            </p>
            <h1 className="mt-3 text-gray-900 dark:text-white">
              <span className="font-Caveat text-5xl font-bold md:text-6xl">
                Chat with us on{' '}
              </span>
              <span className="font-Pacifico text-5xl text-red-500 md:text-6xl">
                Matrix
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-gray-600 lg:mx-0 dark:text-gray-300">
              Our community talks on Matrix, an open network for secure,
              decentralized communication that puts you in control.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a
                href="#matrix-rooms"
                className={buttonClasses('primary', 'lg')}
              >
                Join a room
              </a>
              <a
                href="#get-started"
                className={buttonClasses('secondary', 'lg')}
              >
                New to Matrix?
              </a>
            </div>
          </div>
          <div
            data-reveal
            style={{ '--i': 1 } as CSSProperties}
            className="mx-auto w-full max-w-md"
          >
            <RoomsPreview />
          </div>
        </Container>
      </section>

      {/* What is Matrix */}
      <section className="py-14 md:py-20">
        <Container>
          <div data-reveal className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-gray-900 md:text-4xl dark:text-white">
              What is{' '}
              <span className="text-red-600 dark:text-red-400">Matrix</span>?
            </h2>
            <p className="mt-3 text-gray-600 md:text-lg dark:text-gray-400">
              A standard HTTP API for publishing and subscribing to data, used
              for chat, calls and more, while keeping the history and current
              state of every conversation.
            </p>
          </div>
          <ul className="grid gap-4 md:grid-cols-3">
            {features.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                data-reveal
                style={{ '--i': i } as CSSProperties}
                className="rounded-xl border border-gray-200 bg-white p-6 transition-colors duration-200 hover:border-red-300 dark:border-gray-700/70 dark:bg-gray-800/50 dark:hover:border-red-500/50"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FBEFE4] text-red-600 dark:bg-red-500/15 dark:text-red-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Rooms */}
      <section
        id="matrix-rooms"
        className="scroll-mt-20 bg-[#FDF6F0] py-14 md:py-20 dark:bg-ember-950"
      >
        <Container>
          <div data-reveal className="mb-10 text-center">
            <h2 className="font-Caveat text-5xl font-bold text-gray-900 md:text-6xl dark:text-white">
              Join our rooms
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Pick a room and say hello. Links open in your Matrix client.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {matrixLinks.map((link, i) => (
              <li
                key={link.id}
                data-reveal
                style={{ '--i': i } as CSSProperties}
              >
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 transition-colors duration-200 hover:border-red-300 dark:border-gray-700/70 dark:bg-gray-800/60 dark:hover:border-red-500/50"
                >
                  <span
                    className={cn(
                      'flex h-11 w-11 shrink-0 items-center justify-center rounded-lg',
                      ROOM_ACCENTS[i % ROOM_ACCENTS.length],
                    )}
                  >
                    {ICONS[link.icon ?? 'message']}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-lg font-semibold text-gray-900 transition-colors group-hover:text-red-600 dark:text-gray-100 dark:group-hover:text-red-400">
                      {link.title}
                      <ArrowUpRight
                        className="h-4 w-4 text-gray-400 transition-colors group-hover:text-red-500"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-0.5 block font-mono text-xs text-gray-500 dark:text-gray-400">
                      {roomAddress(link.url)}
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                      {link.description}
                    </span>
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Getting started */}
      <section id="get-started" className="scroll-mt-20 py-14 md:py-20">
        <Container>
          <div data-reveal className="mb-12 text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-gray-900 md:text-4xl dark:text-white">
              New to{' '}
              <span className="text-red-600 dark:text-red-400">Matrix</span>?
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Four steps and you&apos;re in.
            </p>
          </div>
          <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
            {/* Connector behind the step numbers (desktop) */}
            <span
              aria-hidden="true"
              className="absolute top-5 right-[12.5%] left-[12.5%] hidden h-px bg-linear-to-r from-red-300 via-purple-300 to-blue-300 md:block dark:from-red-500/50 dark:via-purple-500/50 dark:to-blue-500/50"
            />
            {steps.map((step, i) => (
              <li
                key={step.title}
                data-reveal
                style={{ '--i': i } as CSSProperties}
                className="relative flex gap-4 md:flex-col md:items-center md:text-center"
              >
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-500 text-sm font-semibold text-white ring-4 ring-white dark:ring-gray-900">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 md:mt-4 dark:text-gray-100">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {step.description}
                  </p>
                  {step.link && (
                    <ButtonLink
                      href={step.link.url}
                      variant="secondary"
                      className="mt-3"
                    >
                      {step.link.text}
                    </ButtonLink>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </main>
    <Footer />
  </div>
);

export default Matrix;
