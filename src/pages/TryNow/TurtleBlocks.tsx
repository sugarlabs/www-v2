import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import FeatureSection from '@/components/TryNow/FeatureSection';
import Paragraph from '@/components/TryNow/Paragraph';
import {
  turtleBlocksData,
  turtleBlocksSections,
  mockupImage,
} from '@/constants/TryNowData/turtleBlocksData';

const TurtleBlocksPage = () => (
  <div className="relative">
    {/* Decorative illustrations (hidden on small screens where they overlap text) */}
    <img
      src="/assets/FloatingSVGs/turtle-blocks-1.svg"
      alt=""
      aria-hidden="true"
      className="hidden md:block absolute top-[10vh] left-[35vw] z-[-1] pointer-events-none w-[clamp(100px,10vw,180px)]"
    />
    <img
      src="/assets/FloatingSVGs/turtle-blocks-2.svg"
      alt=""
      aria-hidden="true"
      className="hidden md:block absolute top-[60vh] right-[50vw] z-[-1] pointer-events-none w-[clamp(80px,9vw,160px)]"
    />

    <Header />
    <main className="page-fade mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
      <FeatureSection data={turtleBlocksData} />

      <p className="w-full md:w-[80%] mx-auto text-center font-bold dark:text-gray-200">
        Note: Turtle Blocks JS closely parallels the Python version of Turtle
        Blocks, the version included in the Sugar distribution. Sugar users
        probably want to use Turtle Blocks rather than Turtle Blocks JS.
      </p>

      <img
        src={mockupImage.path}
        alt="Turtle Blocks mockup"
        loading="lazy"
        decoding="async"
        data-reveal
        className="w-[80%] mx-auto"
      />

      {turtleBlocksSections.map((section, index) => (
        <Paragraph
          key={index}
          title={section.title}
          content={section.content}
          button={section.button}
          links={section.links}
        />
      ))}
    </main>
    <Footer />
  </div>
);

export default TurtleBlocksPage;
