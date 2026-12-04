import React from 'react';
import { Marquee } from '@/components/magicui/Marquee';
import Avatar from '@/components/ui/Avatar';
import { testimonials } from '@/constants/Testimonials';
import { stats } from '@/constants/Stats';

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
    <figure className="bg-white dark:bg-gray-900 rounded-md p-6 flex flex-col items-center text-center min-h-[250px] w-[300px] sm:w-[350px] shadow-sm border border-gray-200 dark:border-gray-700 justify-between">
      {/* Quote Icon */}
      <img
        src={stats.apostrophie}
        alt=""
        width={40}
        height={40}
        loading="lazy"
        decoding="async"
        className="w-10 h-10 self-start opacity-70"
      />

      {/* Feedback Text */}
      <blockquote className="text-gray-700 dark:text-gray-300 mt-2">
        {body}
      </blockquote>

      {/* User Info */}
      <figcaption className="flex items-center mt-4 space-x-3 text-left">
        <Avatar src={img} name={name} />

        <div className="min-w-0">
          <p className="text-lg font-semibold text-gray-900 dark:text-white">
            {name}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 break-words">
            @{username}
          </p>
        </div>
      </figcaption>
    </figure>
  );
};

export function Testimonials() {
  const half = Math.ceil(testimonials.length / 2);
  const firstRow = testimonials.slice(0, half);
  const secondRow = testimonials.slice(half);

  return (
    <section className="w-full bg-linear-to-b from-white to-[#F5DDC8] dark:from-gray-900 dark:via-gray-900 dark:to-ember-950">
      <div className="py-12 md:py-16">
        {/* Heading Section with Hearts */}
        <div
          data-reveal
          className="flex items-center justify-center gap-4 md:gap-6 mb-10 md:mb-12 px-4"
        >
          <img
            src={stats.leftHeart}
            alt=""
            width={80}
            height={111}
            loading="lazy"
            decoding="async"
            className="w-8 md:w-12 lg:w-16"
          />

          <div className="relative flex items-center justify-center gap-4 md:gap-6 lg:gap-8">
            <img
              src={stats.apostrophie}
              alt=""
              width={44}
              height={44}
              loading="lazy"
              decoding="async"
              className="w-8 md:w-12 lg:w-16 -translate-y-2 block max-[400px]:hidden"
            />

            <h2 className="font-bold tracking-wider font-Caveat text-3xl md:text-5xl lg:text-6xl text-black dark:text-white text-center">
              Words of appreciation and
              <br /> admiration from others.
            </h2>

            <img
              src={stats.apostrophie}
              alt=""
              width={44}
              height={44}
              loading="lazy"
              decoding="async"
              className="w-8 md:w-12 lg:w-16 -translate-y-2 scale-x-[-1] block max-[400px]:hidden"
            />
          </div>

          <img
            src={stats.rightHeart}
            alt=""
            width={93}
            height={129}
            loading="lazy"
            decoding="async"
            className="w-8 md:w-12 lg:w-16"
          />
        </div>

        {/* Two gentle marquee rows with soft edge fades */}
        <div
          data-reveal
          style={{ '--i': 1 } as React.CSSProperties}
          className="relative flex flex-col gap-2 w-full overflow-hidden mask-r-from-80% mask-l-from-80%"
        >
          <Marquee pauseOnHover className="w-full py-2">
            {firstRow.map((review) => (
              <ReviewCard key={review.username} {...review} />
            ))}
          </Marquee>
          <Marquee reverse pauseOnHover className="w-full py-2">
            {secondRow.map((review) => (
              <ReviewCard key={review.username} {...review} />
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
