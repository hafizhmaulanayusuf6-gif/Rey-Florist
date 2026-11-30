import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { BOTANICAL_EASE } from '../shared/MotionPrimitives';

export default function ProductGrid({ products, onSelectProduct, columns = 4 }) {
  const gridColsClass =
    columns === 4
      ? 'grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12 md:grid-cols-3 lg:grid-cols-4'
      : 'grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3';

  return (
    <div className={`grid ${gridColsClass}`}>
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.36,
            delay: Math.min(index * 0.035, 0.14),
            ease: BOTANICAL_EASE,
          }}
        >
          <ProductCard product={product} onSelect={onSelectProduct} />
        </motion.div>
      ))}
    </div>
  );
}
