import ImageCarousel, {
  type CarouselImage,
} from '@/components/TryNow/ImageCarousel';

interface FeatureData {
  title: string;
  subtitle: string;
  quote: string;
  description: string;
  images?: CarouselImage[];
  note?: string;
}

/** Decorative image tucked behind a corner of the carousel. */
export interface Decoration {
  src: string;
  className: string;
}

const FeatureSection = ({
  data,
  decorations = [],
}: {
  data: FeatureData;
  decorations?: Decoration[];
}) => (
  <section className="w-[90%] mx-auto py-10 flex flex-col md:flex-row items-center gap-10">
    {/* Left Side: Text Content */}
    <div className="w-full md:w-1/2 text-center md:text-left">
      <h1 className="text-4xl md:text-5xl font-bold text-blue-600 dark:text-blue-400">
        {data.title}
      </h1>
      <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mt-2">
        {data.subtitle}
      </h2>
      <p className="text-lg font-semibold mt-4 dark:text-gray-300">
        {data.quote}
      </p>
      <p className="text-gray-700 dark:text-gray-300 mt-4">
        {data.description}
      </p>
    </div>

    {/* Right Side: Image Carousel. Decorations are anchored to it, so they
        stay clear of the text at every screen size. */}
    <div className="relative w-full md:w-1/2">
      {decorations.map((decoration) => (
        <img
          key={decoration.src}
          src={decoration.src}
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute hidden md:block ${decoration.className}`}
        />
      ))}
      <div className="relative">
        {data.images && data.images.length > 0 ? (
          <ImageCarousel images={data.images} priority />
        ) : (
          <div className="w-full max-w-lg h-64 bg-gray-300 dark:bg-gray-700 rounded-md flex items-center justify-center">
            <p className="text-gray-500 dark:text-gray-400">
              No Image Available
            </p>
          </div>
        )}
      </div>
    </div>

    {/* Optional Note */}
    {data.note && (
      <p className="text-black dark:text-white font-bold mt-6 text-center w-full">
        {data.note}
      </p>
    )}
  </section>
);

export default FeatureSection;
