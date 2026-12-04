const HeroSection = () => (
  <div className="flex flex-col items-center justify-center bg-linear-to-b from-white via-rose-50/70 to-white px-4 pt-12 pb-10 text-center sm:pt-16 sm:pb-12 dark:from-gray-900 dark:via-ember-900 dark:to-gray-900">
    <div className="max-w-full">
      <h1 className="font-Caveat mb-4 text-5xl font-bold tracking-tight sm:text-6xl">
        <span className="text-gray-800 dark:text-gray-200">ABOUT </span>
        <span className="text-blue-800 dark:text-blue-500">US</span>
      </h1>

      <p className="font-Caveat mx-auto max-w-xs text-2xl leading-relaxed text-gray-700 sm:max-w-lg sm:text-3xl md:max-w-3xl md:text-4xl dark:text-gray-200">
        A{' '}
        <span className="font-semibold text-rose-500 dark:text-rose-400">
          Community
        </span>{' '}
        of{' '}
        <span className="font-semibold text-emerald-500 dark:text-emerald-400">
          Open Source
        </span>{' '}
        Enthusiasts
      </p>
    </div>
  </div>
);

export default HeroSection;
