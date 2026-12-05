import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import NavigationLinks from '@/components/shared/NavigationLinks';
import HeroSection from '@/components/AboutUs/HeroSection';
import TextMaskSection from '@/components/AboutUs/TextMaskSection';
import MissionSection from '@/components/AboutUs/MissionSection';
import PrinciplesSection from '@/components/AboutUs/PrinciplesSection';
import GoalsSection from '@/components/AboutUs/GoalsSection';
import ProjectsSection from '@/components/AboutUs/ProjectSection';
import RoadmapSection from '@/components/AboutUs/RoadmapSection';

const AboutUs = () => (
  <div className="min-h-screen bg-white dark:bg-gray-900">
    <Header />

    <main className="page-fade w-full">
      <HeroSection />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <NavigationLinks />
        <TextMaskSection />
      </div>

      <MissionSection />
      <PrinciplesSection />
      <GoalsSection />
      <ProjectsSection />
      <RoadmapSection />
    </main>

    <Footer />
  </div>
);

export default AboutUs;
