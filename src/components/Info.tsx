import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { heroContent, images, mission } from '@/constants/Info';

// Mobile-only and below the hero, so the carousel library loads on demand.
const InfoCarousel = lazy(() => import('@/components/InfoCarousel'));

const bottomImages = Object.entries(images).filter(([key]) =>
  key.startsWith('bottom'),
);

const Info: React.FC = () => {
  return (
    <>
      <div className="bg-white dark:bg-gray-900 font-Inter">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 pt-6 md:pt-8 space-y-12 md:space-y-16">
          {/* Hero Section */}
          <section className="mx-auto max-w-7xl px-2 sm:px-4">
            <div className="relative mb-6 sm:mb-8 rounded-md overflow-hidden shadow-lg bg-white dark:bg-gray-800">
              <img
                src={images.main.src}
                alt={images.main.alt}
                width={images.main.width}
                height={images.main.height}
                fetchPriority="high"
                className="w-full h-[420px] sm:h-[480px] md:h-[540px] lg:h-[600px] object-cover object-[center_35%]"
              />
              {/* Scrims keep the overlaid text readable */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/10" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent md:hidden" />
              <div
                data-reveal
                className="absolute inset-x-0 bottom-0 px-6 pb-6 sm:px-10 sm:pb-10 text-white
                         md:inset-x-auto md:bottom-auto md:left-14 md:top-1/2 md:-translate-y-1/2 md:px-0 md:pb-0 md:pr-14 max-w-2xl"
              >
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4 md:mb-5 leading-tight tracking-tight">
                  {heroContent.title}
                </h1>
                <p className="max-w-xl text-base sm:text-lg md:text-xl leading-relaxed text-white/90 font-light">
                  {heroContent.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/try-sugar"
                    className="inline-flex min-h-11 items-center justify-center rounded bg-white px-5 font-semibold text-gray-900 transition-colors duration-150 hover:bg-gray-100"
                  >
                    Try Sugar
                  </Link>
                  <Link
                    to="/join-development"
                    className="inline-flex min-h-11 items-center justify-center rounded border border-white/70 px-5 font-semibold text-white transition-colors duration-150 hover:bg-white/10"
                  >
                    Join the community
                  </Link>
                </div>
              </div>
            </div>

            {/* Desktop Image Grid */}
            <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {bottomImages.map(([key, image], index) => (
                <div
                  key={key}
                  data-reveal
                  style={{ '--i': index } as React.CSSProperties}
                  className="relative rounded-md overflow-hidden shadow-lg bg-white dark:bg-gray-800"
                >
                  <img
                    src={image.src}
                    alt={image.alt || key}
                    width={image.width}
                    height={image.height}
                    className="w-full h-auto object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  {image.caption && (
                    <div
                      className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 
                     to-transparent p-3 sm:p-4 md:p-6 lg:p-8"
                    >
                      <p className="text-white font-medium text-sm sm:text-base md:text-lg lg:text-xl">
                        {image.caption}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Carousel */}
            <div className="md:hidden">
              {/* Fallback reserves the slide height so nothing shifts. */}
              <Suspense fallback={<div className="h-48 sm:h-64" />}>
                <InfoCarousel items={bottomImages} />
              </Suspense>
            </div>
          </section>

          {/* Mission Section */}
          <section className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-16 lg:gap-20 items-center px-2 sm:px-4">
            <div data-reveal className="space-y-4 md:space-y-6">
              <div className="inline-block px-3 sm:px-4 md:px-6 py-1.5 sm:py-2 md:py-3 bg-red-500/10 dark:bg-red-500/20 rounded">
                <span
                  className="text-xs sm:text-sm font-bold text-red-600 dark:text-red-400 tracking-wider 
                           uppercase"
                >
                  Empowering Young Learners
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black space-y-1 sm:space-y-2 tracking-tight dark:text-white">
                <span className="font-bold tracking-wider font-Caveat text-5xl md:text-6xl">
                  Our Mission?
                </span>
                <div>
                  <div className="text-red-500 font-Caveat text-5xl md:text-6xl">
                    Authentic
                  </div>
                  <span className="font-semibold">Problem</span>
                  <br />
                  <span className="font-semibold">Solving</span>
                </div>
              </h2>

              <h4 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                Igniting Curiosity through Project Based Learning
              </h4>

              <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base md:text-lg font-Roboto">
                Empowering Young Minds with Hands-on Learning, Transforming
                Curiosity into Discovery and Innovation.
              </p>
            </div>

            <div
              data-reveal
              style={{ '--i': 1 } as React.CSSProperties}
              className="relative rounded-md overflow-hidden shadow-sm"
            >
              <img
                src={mission.learnImage}
                alt="Students learning"
                width={5247}
                height={5247}
                className="w-full aspect-[4/3] object-cover"
                loading="lazy"
                decoding="async"
              />

              {/* Captions on a bottom scrim (titles only below 355px) */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/60 to-transparent px-4 pt-16 pb-4 sm:px-6 sm:pb-6">
                <div className="grid gap-3 sm:grid-cols-2 sm:gap-6">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold min-[355px]:mb-1 text-amber-100 font-AnonymousPro">
                      Project Based Learning
                    </h3>
                    <p className="hidden min-[355px]:block text-white text-xs sm:text-sm leading-snug">
                      Empowering learners and educators with hands-on
                      project-based tools that enable creation and real-world
                      problem-solving.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold min-[355px]:mb-1 text-amber-100 font-AnonymousPro">
                      Challenge and Fun: It&apos;s hard fun.
                    </h3>
                    <p className="hidden min-[355px]:block text-white text-xs sm:text-sm leading-snug">
                      Bringing interactive, meaningful experiences that make
                      education exciting and impactful.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Info;
