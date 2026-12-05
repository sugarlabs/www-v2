import { useState, type CSSProperties } from 'react';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import FeatureSection from '@/components/TryNow/FeatureSection';
import Paragraph from '@/components/TryNow/Paragraph';
import LogoCard from '@/components/TryNow/LogoCard';
import {
  raspberrydata,
  raspberrySections,
  raspberryLogoCards,
  raspberrySteps,
} from '@/constants/TryNowData/raspberryPiData';
import StepsToUse from '@/components/TryNow/StepsToUse';
import { useScroll } from '@/components/TryNow/useScroll';

const RaspberryPiPage = () => {
  const [selectedSteps, setSelectedSteps] = useState(raspberrySteps[0]);
  const { stepsRef, scrollToSteps } = useScroll();

  return (
    <div>
      <Header />
      <main className="page-fade mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <FeatureSection data={raspberrydata} />

        {raspberrySections.map((section, index) => (
          <Paragraph
            key={index}
            title={section.title}
            content={section.content}
            button={section.button}
            links={section.links}
          />
        ))}

        <section className="w-[90%] mx-auto py-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {raspberryLogoCards.map((card, index) => {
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
                    const found = raspberrySteps.find(
                      (g) =>
                        g.heading.toLowerCase().includes(key) || g.is === key,
                    );
                    if (found) {
                      setSelectedSteps(found);
                      // Wait a frame so the new steps are laid out first.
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
      </main>
      <Footer />
    </div>
  );
};

export default RaspberryPiPage;
