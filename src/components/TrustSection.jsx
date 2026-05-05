import { motion } from 'framer-motion'

const trusts = [
  { icon: '🌿', title: '100% Natural Ingredients', desc: 'No artificial colours, flavours or preservatives. Just pure nature.' },
  { icon: '📜', title: 'Traditional Recipes', desc: 'Passed down through generations from village grandmothers.' },
  { icon: '🤲', title: 'Made in Small Batches', desc: 'Every batch is handcrafted with care and attention to quality.' },
  { icon: '🚚', title: 'Fresh Delivery', desc: 'Packed fresh and delivered straight to your doorstep.' },
]

export default function TrustSection() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-rustic text-3xl md:text-4xl font-bold text-amber-900">Why Choose Us?</h2>
          <p className="text-amber-600 mt-2">The taste of home, delivered to you</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trusts.map((item, i) => (
            <motion.div
              key={item.title}
              className="text-center p-6 rounded-2xl bg-amber-50 border border-amber-100 hover:shadow-lg transition-all"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="font-rustic font-bold text-amber-900 mb-2">{item.title}</h3>
              <p className="text-amber-700 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
