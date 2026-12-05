import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import Product from '@/components/Product';

const ProductsPage = () => (
  <div className="bg-white dark:bg-gray-900">
    <Header />
    <main>
      <div className="bg-linear-to-b from-[#FDF1E8] to-white dark:from-ember-900 dark:to-gray-900">
        <div className="mx-auto max-w-7xl px-4 pt-12 pb-2 text-center sm:px-6 md:pt-16 lg:px-8">
          <p className="font-AnonymousPro text-sm tracking-wide text-[#975555] md:text-base dark:text-[#E8B9A0]">
            wear sugar labs
          </p>
          <h1 className="mt-2 text-gray-900 dark:text-white">
            <span className="font-Pacifico text-5xl text-red-500 md:text-6xl dark:text-red-400">
              Our
            </span>{' '}
            <span className="font-Caveat text-6xl font-bold md:text-7xl">
              merchandise
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl font-Roboto text-base leading-relaxed text-gray-600 md:text-lg dark:text-gray-400">
            Every purchase supports Sugar Labs, a US-based 501(c)(3) nonprofit.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <Product />
      </div>
    </main>
    <Footer />
  </div>
);

export default ProductsPage;
