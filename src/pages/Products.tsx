import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import Product from '@/components/Product';

const ProductsPage = () => (
  <div className="bg-white dark:bg-gray-900">
    <Header />
    <main>
      <div className="bg-linear-to-b from-[#FDF1E8] to-white dark:from-ember-900 dark:to-gray-900">
        <h1 className="mx-auto max-w-7xl px-4 pt-10 pb-4 text-center font-[Oswald] text-6xl font-extralight tracking-wide sm:px-6 sm:text-7xl md:pt-14 md:text-8xl lg:px-8 lg:text-9xl">
          <span className="text-black dark:text-white">OUR</span>{' '}
          <span className="text-red-500 dark:text-red-400">MERCHANDISE</span>
        </h1>
      </div>
      <div className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <Product />
      </div>
    </main>
    <Footer />
  </div>
);

export default ProductsPage;
