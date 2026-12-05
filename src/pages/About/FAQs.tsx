import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import { useMemo, useState, type CSSProperties } from 'react';
import { stats } from '@/constants/Stats';
import faqs, {
  FAQ_CATEGORIES,
  type FaqCategory,
} from '@/constants/aboutUs/faqs';
import { quickAnswers } from '@/constants/aboutUs/quickanswers';
import FAQItem from '@/components/FAQItem';

const filterClasses = (active: boolean) =>
  `inline-flex min-h-11 cursor-pointer items-center rounded px-4 capitalize transition-colors duration-150 ${
    active
      ? 'bg-blue-600 text-white'
      : 'bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
  }`;

const FAQs = () => {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('all');

  const filteredFaqs = useMemo(
    () =>
      selectedCategory === 'all'
        ? faqs
        : faqs.filter((faq) => faq.category === selectedCategory),
    [selectedCategory],
  );

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      <Header />
      <main className="page-fade mx-auto flow-root w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top FAQs Section */}
        <section className="mx-auto my-8 flex max-w-5xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-left md:w-1/2 md:pr-8">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              FAQs
            </h1>
            <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">
              Have questions? Here you'll find the answers most valued by our
              partners, along with access to step-by-step instructions and
              support.
            </p>
          </div>

          <div className="flex justify-center md:w-1/2 md:justify-end">
            <img
              src={stats.faq}
              alt="FAQs Illustration"
              width={500}
              height={500}
              fetchPriority="high"
              className="h-auto w-full max-w-xs md:max-w-[400px] lg:max-w-[500px]"
            />
          </div>
        </section>

        <div className="mx-auto max-w-5xl">
          {/* Quick Answers */}
          <section className="my-10" aria-labelledby="quick-answers-heading">
            <h2
              data-reveal
              id="quick-answers-heading"
              className="mb-6 text-3xl font-bold text-gray-900 dark:text-white"
            >
              Quick Answers
            </h2>
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {quickAnswers.map((qa, index) => (
                <li
                  key={qa.question}
                  data-reveal
                  style={{ '--i': index } as CSSProperties}
                  className="group flex flex-col items-center rounded-md border border-gray-200 bg-white p-6 shadow-sm transition-colors duration-200 hover:border-red-300 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-red-500/50"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-[#FBEFE4] transition-colors duration-200 group-hover:bg-red-100 dark:bg-[#EADBCD] dark:group-hover:bg-red-200">
                    <img src={qa.image} alt="" className="h-6 w-6" />
                  </div>
                  <h3 className="text-center font-semibold transition-colors duration-200 group-hover:text-red-600 dark:group-hover:text-red-400">
                    {qa.question}
                  </h3>
                  <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
                    {qa.answer}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* Category Filter Section */}
          <section
            data-reveal
            className="my-8"
            aria-labelledby="faq-filter-heading"
          >
            <h2 id="faq-filter-heading" className="mb-4 text-2xl font-bold">
              Filter by Category
            </h2>
            <div className="flex flex-wrap gap-3">
              {FAQ_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={selectedCategory === category}
                  className={filterClasses(selectedCategory === category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </section>

          {/* Categorized FAQs */}
          <section
            data-reveal
            className="my-10"
            aria-labelledby="faq-list-heading"
          >
            <h2
              id="faq-list-heading"
              className="mb-6 text-3xl font-bold text-gray-900 capitalize dark:text-white"
            >
              {selectedCategory === 'all'
                ? 'All FAQs'
                : `${selectedCategory} FAQs`}
            </h2>
            <div className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq) => (
                  <FAQItem
                    key={faq.question}
                    question={faq.question}
                    answer={faq.answer}
                  />
                ))
              ) : (
                <p className="py-4 text-center text-gray-600 dark:text-gray-400">
                  No FAQs found for this category.
                </p>
              )}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default FAQs;
