const TextMaskSection = () => (
  <div className="py-8 md:py-10">
    <div data-reveal className="overflow-hidden rounded-md shadow-md">
      <img
        src="/assets/Images/teach.webp"
        alt="A teacher and students learning together with Sugar Labs tools"
        width={2048}
        height={1536}
        decoding="async"
        className="h-[280px] w-full object-cover md:h-[400px]"
      />

      <div className="bg-white px-6 py-8 text-center md:px-12 dark:bg-gray-800">
        <h2 className="mb-3 text-lg font-medium text-blue-600 md:text-xl dark:text-blue-400">
          Innovate. Educate. Transform.
        </h2>
        <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-700 md:text-lg dark:text-gray-300">
          Sugar Labs creates innovative educational tools that transform how
          children learn and explore technology. Our community-driven approach
          empowers young minds to become creators, not just consumers.
        </p>
      </div>
    </div>
  </div>
);

export default TextMaskSection;
