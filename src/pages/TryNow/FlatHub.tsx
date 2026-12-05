import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import FeatureSection from '@/components/TryNow/FeatureSection';
import Paragraph from '@/components/TryNow/Paragraph';
import LogoCards from '@/components/TryNow/LogoCards';
import NumberedCard from '@/components/TryNow/NumberedCard';
import {
  flathubData,
  flathubSections,
  flathubLogoCards,
  numberedCards1,
  numberedCards2,
} from '@/constants/TryNowData/flathubData';

const headingClasses =
  'text-3xl sm:text-4xl font-semibold border-b-2 border-gray-300 dark:border-gray-600 pb-2 font-[Caveat] text-center mx-auto w-fit dark:text-white';

type StepCard = {
  number: string;
  title: string;
  description: string;
  borderColor: string;
  link?: string;
};

const steps: { title: string; cards: StepCard[] }[] = [
  { title: 'Getting Started', cards: numberedCards1 },
  { title: 'Next Steps', cards: numberedCards2 },
];

const FlatHubPage = () => (
  <div className="relative">
    {/* Decorative illustrations (hidden on small screens where they overlap text) */}
    <img
      src="/assets/FloatingSVGs/flathub-1.svg"
      alt=""
      aria-hidden="true"
      className="hidden md:block absolute top-[15vh] left-[35vw] z-[-1] pointer-events-none w-[clamp(100px,10vw,150px)]"
    />
    <img
      src="/assets/FloatingSVGs/flathub-2.svg"
      alt=""
      aria-hidden="true"
      className="hidden md:block absolute top-[65vh] right-[50vw] z-[-1] pointer-events-none w-[clamp(40px,9vw,160px)]"
    />

    <Header />

    <main className="page-fade mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
      <FeatureSection data={flathubData} />

      {flathubSections.map((section, index) => (
        <Paragraph
          key={index}
          title={section.title}
          content={section.content}
          button={section.button}
          buttonLink={section.buttonLink}
        />
      ))}

      <h2 data-reveal className={`${headingClasses} mt-10`}>
        What can you do with <span className="text-[#68A6F7]">Flatpak</span>?
      </h2>

      <LogoCards data={flathubLogoCards} />

      <div className="flex flex-col md:flex-row justify-center gap-4 my-8">
        {steps.map((group) => (
          <div key={group.title} className="w-full md:w-1/2">
            <h2
              data-reveal
              className="text-3xl font-semibold mb-4 text-center font-Caveat dark:text-white"
            >
              {group.title}
            </h2>
            <div className="grid grid-cols-1 gap-4 mt-6 p-4">
              {group.cards.map((card, index) => (
                <NumberedCard
                  key={card.number}
                  index={index}
                  number={card.number}
                  title={card.title}
                  description={card.description}
                  borderColor={card.borderColor}
                  link={card.link}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Developer Section */}
      <div
        data-reveal
        className="my-12 p-6 bg-gray-50 dark:bg-gray-800 rounded-md shadow-sm"
      >
        <h2 className={`${headingClasses} mb-6`}>
          For{' '}
          <span className="text-blue-600 dark:text-blue-400">Developers</span>
        </h2>
        <div className="max-w-3xl mx-auto">
          <p className="text-lg mb-4 dark:text-gray-300">
            Looking to package and distribute Sugar activities using Flatpak?
            Our comprehensive guide walks you through the entire process of
            creating, building, and publishing Flatpak applications.
          </p>
          <div className="flex justify-center mt-6">
            <a
              href="https://github.com/tchx84/sugarapp/blob/master/flatpak-guide.md"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center px-6 rounded font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-150"
            >
              View Developer Guide
            </a>
          </div>
        </div>
      </div>
    </main>

    <Footer />
  </div>
);

export default FlatHubPage;
