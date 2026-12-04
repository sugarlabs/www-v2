import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import Container from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';

const NotFoundPage = () => (
  <div className="flex min-h-screen flex-col bg-[#FFFEF9] font-sans dark:bg-gray-900">
    <Header />
    <main className="flex flex-grow items-center bg-linear-to-b from-white to-rose-50/40 dark:from-gray-900 dark:to-ember-900 py-16 md:py-24">
      <Container className="text-center">
        <p className="font-Pacifico text-6xl text-red-500 md:text-7xl dark:text-red-400">
          404
        </p>
        <h1 className="font-Caveat mt-4 text-5xl font-bold text-gray-900 md:text-6xl dark:text-gray-100">
          Oops, this page{' '}
          <span className="text-blue-700 dark:text-blue-400">wandered off</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-gray-600 md:text-lg dark:text-gray-400">
          The page you're looking for doesn't exist or has moved. It may be a
          mistyped URL or an outdated link.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" size="lg">
            Back to home
          </ButtonLink>
          <ButtonLink href="/news" variant="secondary" size="lg">
            Read the news
          </ButtonLink>
        </div>
      </Container>
    </main>
    <Footer />
  </div>
);

export default NotFoundPage;
