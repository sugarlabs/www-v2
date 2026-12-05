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
  <div>
    <Header />
    <main className="page-fade mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
      <FeatureSection
        data={turtleBlocksData}
        decorations={[
          {
            src: '/assets/FloatingSVGs/turtle-blocks-1.svg',
            className: '-top-12 -left-6 w-[clamp(80px,8vw,140px)]',
          },
        ]}
      />

      <p className="w-full md:w-[80%] mx-auto text-center font-bold dark:text-gray-200">
        Note: Turtle Blocks JS closely parallels the Python version of Turtle
        Blocks, the version included in the Sugar distribution. Sugar users
        probably want to use Turtle Blocks rather than Turtle Blocks JS.
      </p>

      <div data-reveal className="relative w-[80%] mx-auto">
        <img
          src="/assets/FloatingSVGs/turtle-blocks-2.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-[8%] hidden w-[clamp(70px,7vw,130px)] md:block"
        />
        <img
          src={mockupImage.path}
          alt="Turtle Blocks mockup"
          loading="lazy"
          decoding="async"
          className="relative w-full"
        />
      </div>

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
