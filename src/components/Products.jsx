import { motion } from 'framer-motion'
import ProductCard from './ProductCard'
import ComingSoonCard from './ComingSoonCard'
import { products as availableProducts } from '../data/products'

const comingSoonVeg = ['Lemon Pickle', 'Garlic Pickle', 'Mixed Veg Pickle']
const comingSoonNonVeg = ['Chicken Pickle', 'Mutton Pickle', 'Prawn Pickle']

export default function Products() {
  return (
    <section id="products" className="py-20 px-4 bg-amber-50">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-amber-600 font-semibold tracking-widest uppercase text-sm">Our Products</span>
          <h2 className="font-rustic text-4xl md:text-5xl font-bold text-amber-900 mt-2 mb-4">
            🥭 Fresh Homemade Pickles
          </h2>
          <p className="text-amber-700 max-w-xl mx-auto">
            Made in small batches using traditional village recipes. Every jar is packed with authentic flavour.
          </p>
        </motion.div>

        {/* Available products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {availableProducts.map(product => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>

        {/* Coming Soon */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="font-rustic text-3xl font-bold text-amber-800 mb-2">🔜 Coming Soon</h3>
          <p className="text-amber-600">More delicious varieties on the way!</p>
        </motion.div>

        {/* Veg coming soon */}
        <p className="text-green-700 font-bold text-sm uppercase tracking-widest mb-4 text-center">🥗 Veg Pickles</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {comingSoonVeg.map(name => (
            <ComingSoonCard key={name} name={name} type="veg" />
          ))}
        </div>

        {/* Non-veg coming soon */}
        <p className="text-red-700 font-bold text-sm uppercase tracking-widest mb-4 text-center">🍗 Non-Veg Pickles</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {comingSoonNonVeg.map(name => (
            <ComingSoonCard key={name} name={name} type="nonveg" />
          ))}
        </div>
      </div>
    </section>
  )
}
