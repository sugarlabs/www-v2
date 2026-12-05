import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import FeatureSection from '@/components/TryNow/FeatureSection';
import Paragraph from '@/components/TryNow/Paragraph';
import LogoCards from '@/components/TryNow/LogoCards';
import {
  trisquelSections,
  trisquelData,
  trisquelLogoCards,
} from '@/constants/TryNowData/trisquelData';

const TrisquelPage = () => (
  <div>
    <Header />
    <main className="page-fade mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
      <FeatureSection data={trisquelData} />

      {trisquelSections.map((section, index) => (
        <Paragraph
          key={index}
          title={section.title}
          content={section.content}
          button={section.button}
        />
      ))}

      <h2
        data-reveal
        className="text-3xl sm:text-4xl font-semibold border-b-2 border-gray-300 dark:border-gray-600 pb-2 font-[Caveat] text-center mx-auto w-fit mt-10 dark:text-white"
      >
        Learn and Try!
      </h2>

      <LogoCards data={trisquelLogoCards} />
    </main>
    <Footer />
  </div>
);

export default TrisquelPage;
