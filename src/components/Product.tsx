import { products, type ProductType } from '@/constants/ProductsData';
import ImageCarousel from '@/components/TryNow/ImageCarousel';

const Product = () => (
  <section className="py-12">
    <div className="max-w-5xl mx-auto grid grid-cols-1 gap-12">
      {products.map((product, index) => (
        <ProductCard
          key={product.name}
          product={product}
          priority={index === 0}
        />
      ))}
    </div>
  </section>
);

const ProductCard = ({
  product,
  priority,
}: {
  product: ProductType;
  priority: boolean;
}) => {
  const images = Object.entries(product.colors).map(([color, src]) => ({
    src,
    alt: `${product.name} in ${color}`,
  }));

  return (
    <div
      // The first product is above the fold and paints immediately.
      data-reveal={priority ? undefined : true}
      className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-gray-200 dark:border-gray-700 pb-10"
    >
      <div className="w-full">
        <ImageCarousel images={images} priority={priority} />
      </div>

      <div>
        <h2 className="text-2xl md:text-3xl font-semibold dark:text-white">
          {product.name}
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          {product.description}
        </p>

        <a
          href={product.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-11 items-center bg-blue-600 text-white px-6 rounded text-lg shadow-sm hover:bg-blue-700 transition-colors duration-150"
        >
          Buy Now
        </a>
      </div>
    </div>
  );
};

export default Product;
