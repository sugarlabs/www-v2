import { ArrowLeft } from 'lucide-react';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import Try from '@/components/Try';
import { useGoBack } from '@/lib/useGoBack';

const TrySugar = () => {
  const goBack = useGoBack('/');

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      {/* Same peach as the Try section, so its colour runs edge to edge. */}
      <main className="flex-grow bg-[#F6DEC9] dark:bg-ember-950">
        <div className="px-4 pt-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <button
              type="button"
              onClick={goBack}
              className="-ml-4 inline-flex min-h-11 items-center rounded px-4 text-[#975555] transition-colors duration-150 hover:bg-white/50 hover:text-red-600 dark:text-rose-300 dark:hover:bg-white/5"
            >
              <ArrowLeft className="mr-2 h-5 w-5" aria-hidden="true" />
              Back
            </button>
          </div>
        </div>
        <Try headingLevel="h1" />
      </main>
      <Footer />
    </div>
  );
};

export default TrySugar;
