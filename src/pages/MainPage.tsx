import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import Stats from '@/components/Stats';
import Try from '@/components/Try';
import Info from '@/components/Info';
import { Testimonials } from '@/components/Testimonials';
import { TryMore } from '@/components/TryMore3D';
import Donation from '@/components/Donation';
import PromoBanner from '@/sections/Banner';
import { bannerConfigs } from '@/constants/Banner';

const MainPage = () => {
  return (
    <div className="bg-white dark:bg-gray-900">
      <Header />
      <PromoBanner bannerConfigs={bannerConfigs} />
      <main>
        <Info />
        <Stats />
        <Testimonials />
        <Try />
        <TryMore />
        <Donation />
      </main>
      <Footer />
    </div>
  );
};

export default MainPage;
