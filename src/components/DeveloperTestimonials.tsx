import { developertestimonials } from '@/constants/VolunteerAndDev/DeveloperTestimonials';
import { stats } from '@/constants/Stats';
import { Marquee } from '@/components/magicui/Marquee';
import Avatar from '@/components/ui/Avatar';

const ReviewCard = ({
  img,
  name,
  username,
  body,
}: {
  img: string;
  name: string;
  username: string;
  body: string;
}) => {
  return (
    <figure className="m-2 flex min-h-[250px] w-[300px] flex-col items-center justify-between rounded-md border border-gray-200 bg-white p-6 text-center shadow-sm sm:w-[350px] dark:border-gray-700 dark:bg-gray-900">
      <img
        src={stats.apostrophie}
        alt=""
        width={40}
        height={40}
        loading="lazy"
        className="h-10 w-10 self-start opacity-70"
      />

      <blockquote className="mt-2 text-gray-700 dark:text-gray-300">
        {body}
      </blockquote>

      <figcaption className="mt-4 flex items-center gap-3 self-stretch text-left">
        <Avatar src={img} name={name} />
        <div className="min-w-0">
          <p className="text-lg font-semibold text-gray-900 dark:text-white">
            {name}
          </p>
          <p className="text-sm break-words text-gray-500 dark:text-gray-400">
            @{username}
          </p>
        </div>
      </figcaption>
    </figure>
  );
};

export function DeveloperTestimonials() {
  return (
    <div className="w-full py-6">
      {/* Heading with hearts */}
      <div
        data-reveal
        className="mb-12 flex items-center justify-center gap-4 md:gap-6"
      >
        <img src={stats.leftHeart} alt="" className="w-8 md:w-12 lg:w-16" />

        <div className="relative flex items-center justify-center gap-4 md:gap-6 lg:gap-8">
          <img
            src={stats.apostrophie}
            alt=""
            className="block w-8 -translate-y-2 max-[400px]:hidden md:w-12 lg:w-16"
          />

          <h2 className="text-center font-Caveat text-4xl font-bold tracking-wider text-gray-800 md:text-5xl dark:text-gray-200">
            What do developers say
            <br />
            about their journey?
          </h2>

          <img
            src={stats.apostrophie}
            alt=""
            className="block w-8 -translate-y-2 scale-x-[-1] max-[400px]:hidden md:w-12 lg:w-16"
          />
        </div>

        <img src={stats.rightHeart} alt="" className="w-8 md:w-12 lg:w-16" />
      </div>

      {/* Testimonials */}
      <div
        data-reveal
        className="relative mt-6 flex w-full flex-col items-center justify-center overflow-hidden mask-r-from-80% mask-l-from-80%"
      >
        <Marquee pauseOnHover className="w-full">
          {developertestimonials.map((review) => (
            <ReviewCard key={review.username} {...review} />
          ))}
        </Marquee>
      </div>
    </div>
  );
}
