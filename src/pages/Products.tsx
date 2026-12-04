import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import Product from '@/components/Product';

const ProductsPage = () => (
  <div className="bg-white dark:bg-gray-900">
    <Header />
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
      <h1 className="text-5xl sm:text-6xl font-extralight text-center mb-6 font-[Oswald] tracking-wide py-8">
        <span className="text-black dark:text-white">OUR</span>{' '}
        <span className="text-red-500">MERCHANDISE</span>
      </h1>
      <Product />
    </main>
    <Footer />
  </div>
);

export default ProductsPage;
