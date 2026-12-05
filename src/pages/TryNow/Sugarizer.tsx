import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import FeatureSection from '@/components/TryNow/FeatureSection';
import LogoCards from '@/components/TryNow/LogoCards';
import {
  logoCardsData,
  sugarizerData,
  mockupImage,
} from '@/constants/TryNowData/sugarizerData';

const SugarizerPage = () => (
  <div className="relative">
    {/* Decorative illustration (hidden on small screens where it overlaps text) */}
    <img
      src="/assets/FloatingSVGs/sugarizer-1.svg"
      alt=""
      aria-hidden="true"
      className="hidden md:block absolute top-[28vh] left-[30vw] z-[-1] pointer-events-none w-[clamp(100px,10vw,180px)]"
    />

    <Header />
    <main className="page-fade mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
      <FeatureSection data={sugarizerData} />

      <img
        src={mockupImage.path}
        alt="Sugarizer mockup"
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
      <LogoCards data={logoCardsData} />
    </main>
    <Footer />
  </div>
);

export default SugarizerPage;
