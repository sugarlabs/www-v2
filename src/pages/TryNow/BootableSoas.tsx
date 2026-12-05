import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import FeatureSection from '@/components/TryNow/FeatureSection';
import {
  bootableSoasData,
  logocardsdata,
  mockupImage,
  SugarSteps,
} from '@/constants/TryNowData/bootableSoasData';
import StepsToUse from '@/components/TryNow/StepsToUse';
import { useScroll } from '@/components/TryNow/useScroll';
import LogoCard from '@/components/TryNow/LogoCard';

const BootableSoasPage = () => {
  const [selectedSteps, setSelectedSteps] = useState(SugarSteps[0]);
  const { stepsRef, scrollToSteps } = useScroll();

  return (
    <div>
      <Header />
      <main className="page-fade mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <FeatureSection data={bootableSoasData} />

        <img
          src={mockupImage.path}
          alt="Sugar on a Stick mockup"
          loading="lazy"
          decoding="async"
          data-reveal
          className="w-[80%] mx-auto"
        />

        <h2
          data-reveal
          className="text-3xl sm:text-4xl font-semibold border-b-2 border-gray-300 dark:border-gray-600 pb-2 font-[Caveat] text-center mx-auto w-fit mt-10 dark:text-white"
        >
          Try it now!
        </h2>

        <section className="w-[90%] mx-auto py-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {logocardsdata.map((card, index) => {
            const key = card.title.replace(/^using\s+/i, '').toLowerCase();
            return (
              <div
                key={card.title}
                data-reveal
                style={{ '--i': index } as CSSProperties}
                className="flex"
              >
                <LogoCard
                  logo={card.logo}
                  title={card.title}
                  selected={selectedSteps.heading.toLowerCase().includes(key)}
                  onClick={() => {
                    const found = SugarSteps.find(
                      (g) =>
                        g.heading.toLowerCase().includes(key) || g.is === key,
                    );
                    if (found) {
                      setSelectedSteps(found);
                      requestAnimationFrame(scrollToSteps);
                    }
                  }}
                />
              </div>
            );
          })}
        </section>

        <div ref={stepsRef} className="scroll-mt-20">
          <StepsToUse key={selectedSteps.heading} {...selectedSteps} />
        </div>

        <p className="mt-4 text-center text-xl md:text-2xl text-gray-700 dark:text-gray-300">
          Cut to the chase and get your pre-installed Sugar on a Stick{' '}
          <Link
            className="link-underline text-blue-700 font-semibold dark:text-blue-400"
            to="/products"
          >
            now!
          </Link>
        </p>
      </main>
      <Footer />
    </div>
  );
};

export default BootableSoasPage;
