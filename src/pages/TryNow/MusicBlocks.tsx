import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import FeatureSection from '@/components/TryNow/FeatureSection';
import Paragraph from '@/components/TryNow/Paragraph';
import LogoCards from '@/components/TryNow/LogoCards';
import TeamSection from '@/components/TryNow/TeamSection';
import NumberedCard from '@/components/TryNow/NumberedCard';
import {
  musicBlocksData,
  mockupImage,
  musicblockstext,
  musicBlocksSections,
  foundabug,
  musicBlocksLogoCards,
  teamMembers,
  numberedCards1,
  numberedCards2,
} from '@/constants/TryNowData/musicBlocksData';

const floatingSvgs = [
  {
    src: '/assets/FloatingSVGs/music-block-1.svg',
    className: 'top-[10vh] left-[30vw] w-[clamp(100px,10vw,180px)]',
  },
  {
    src: '/assets/FloatingSVGs/music-block-2.svg',
    className: 'top-[65vh] right-[50vw] w-[clamp(80px,9vw,160px)]',
  },
  {
    src: '/assets/FloatingSVGs/music-block-3.svg',
    className: 'top-[10vh] right-[15vw] w-[clamp(90px,10vw,170px)]',
  },
];

const headingClasses =
  'text-3xl sm:text-4xl font-semibold border-b-2 border-gray-300 dark:border-gray-600 pb-2 font-[Caveat] text-center mx-auto w-fit mt-10 dark:text-white';

const MusicBlocksPage = () => (
  <div className="relative">
    {/* Decorative illustrations (hidden on small screens where they overlap text) */}
    {floatingSvgs.map((svg) => (
      <img
        key={svg.src}
        src={svg.src}
        alt=""
        aria-hidden="true"
        className={`hidden md:block absolute z-[-1] pointer-events-none ${svg.className}`}
      />
    ))}

    <Header />
    <main className="page-fade mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
      <FeatureSection data={musicBlocksData} />

      <p className="flex justify-center flex-wrap">
        <span className="text-[#436EA6]">Learn music</span>
        <span className="dark:text-white">,</span>&nbsp;
        <span className="text-[#FEC613]">math</span>
        <span className="dark:text-white">, and</span>&nbsp;
        <span className="text-[#AB486A]">programming</span>
        &nbsp;<span className="dark:text-white">together.</span>
      </p>
      <div className="w-[80%] mx-auto mt-6 flex justify-center">
        <img
          src={musicblockstext.path}
          alt="Music Blocks"
          width={957}
          height={158}
          loading="lazy"
          decoding="async"
          className="w-[60%] max-w-xs"
        />
      </div>

      <div data-reveal className="w-[80%] mx-auto flex justify-center">
        <img
          src={mockupImage.path}
          alt="Music Blocks mockup"
          width={1993}
          height={1185}
          loading="lazy"
          decoding="async"
          className="w-[80%] mx-auto"
        />
      </div>

      <p data-reveal className="w-full md:w-[80%] mx-auto dark:text-gray-300">
        Music Blocks is an American-made educational software that teaches
        music, math, and programming all at once. By combining blocks that
        indicate instruments and rhythms, and by changing the pitch values,
        children can create music from scratch, even if they are not familiar
        with music, are not good at math, or are new to programming. It is a
        groundbreaking software that allows children to learn these things.
      </p>

      {musicBlocksSections.map((section, index) => (
        <Paragraph
          key={index}
          title={section.title}
          content={section.content}
          button={section.button}
          links={section.links}
        />
      ))}

      <h2 data-reveal className={headingClasses}>
        What can you do with{' '}
        <span className="text-[#68A6F7]">Music Blocks</span>?
      </h2>

      <LogoCards data={musicBlocksLogoCards} />

      <h2 data-reveal className={headingClasses}>
        How <span className="text-[#68A6F7]">Music Blocks</span> helps your
        child's education
      </h2>

      {[numberedCards1, numberedCards2].map((cards, row) => (
        <div key={row} className="grid md:grid-cols-3 gap-8 mt-12">
          {cards.map((card, index) => (
            <NumberedCard
              key={card.number}
              index={index}
              number={card.number}
              title={card.title}
              description={card.description}
              image={card.image}
              borderColor={card.borderColor}
            />
          ))}
        </div>
      ))}

      <TeamSection members={teamMembers} />

      {foundabug.map((section, index) => (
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

export default MusicBlocksPage;
