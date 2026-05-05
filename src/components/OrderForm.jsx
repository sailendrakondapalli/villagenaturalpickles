import { useState } from 'react'
import { motion } from 'framer-motion'

const pickleOptions = [
  'Mango Avakaya - 1kg (₹249)',
  'Mango Avakaya - 500g (₹149)',
  'Mango Avakaya - 250g (₹99)',
  'Bellam Avakaya - 1kg (₹269)',
  'Bellam Avakaya - 500g (₹169)',
  'Bellam Avakaya - 250g (₹119)',
  'Karam Magay - 1kg (₹249)',
  'Karam Magay - 500g (₹149)',
  'Karam Magay - 250g (₹99)',
  'Bellam Magay - 1kg (₹269)',
  'Bellam Magay - 500g (₹169)',
  'Bellam Magay - 250g (₹119)',
  'Tomato Pickle - 1kg (₹149)',
  'Tomato Pickle - 500g (₹99)',
  'Tomato Pickle - 250g (₹69)',
  'Gongura Pickle - 1kg (₹149)',
  'Gongura Pickle - 500g (₹99)',
  'Gongura Pickle - 250g (₹69)',
  'Nimmakay Pickle - 1kg (₹149)',
  'Nimmakay Pickle - 500g (₹99)',
  'Nimmakay Pickle - 250g (₹69)',
  'Dhabbakay Pickle - 1kg (₹179)',
  'Dhabbakay Pickle - 500g (₹109)',
  'Dhabbakay Pickle - 250g (₹79)',
]

export default function OrderForm() {
  const [form, setForm] = useState({ name: '', phone: '', pickle: '', quantity: '1' })

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    const msg = encodeURIComponent(
      `New Order Request:\nName: ${form.name}\nPhone: ${form.phone}\nPickle: ${form.pickle}\nQuantity: ${form.quantity}`
    )
    window.open(`https://wa.me/918143724405?text=${msg}`, '_blank')
  }

  return (
    <section id="order" className="py-20 px-4 bg-amber-900">
      <div className="max-w-2xl mx-auto">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-rustic text-4xl font-bold text-yellow-300 mb-2">📝 Place Your Order</h2>
          <p className="text-amber-200">Fill in the details and we'll connect on WhatsApp</p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 space-y-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <label className="block text-amber-200 text-sm font-semibold mb-1">Your Name *</label>
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full bg-white/20 border border-white/30 text-white placeholder-amber-300 rounded-xl px-4 py-3 focus:outline-none focus:border-yellow-400 transition-colors"
            />
          </div>

          <div>
            <label className="block text-amber-200 text-sm font-semibold mb-1">Phone Number *</label>
            <input
              type="tel"
              name="phone"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              className="w-full bg-white/20 border border-white/30 text-white placeholder-amber-300 rounded-xl px-4 py-3 focus:outline-none focus:border-yellow-400 transition-colors"
            />
          </div>

          <div>
            <label className="block text-amber-200 text-sm font-semibold mb-1">Select Pickle *</label>
            <select
              name="pickle"
              required
              value={form.pickle}
              onChange={handleChange}
              className="w-full bg-amber-900 border border-white/30 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-yellow-400 transition-colors"
            >
              <option value="">-- Choose a pickle --</option>
              {pickleOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-amber-200 text-sm font-semibold mb-1">Quantity *</label>
            <input
              type="number"
              name="quantity"
              required
              min="1"
              max="50"
              value={form.quantity}
              onChange={handleChange}
              className="w-full bg-white/20 border border-white/30 text-white placeholder-amber-300 rounded-xl px-4 py-3 focus:outline-none focus:border-yellow-400 transition-colors"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-400 text-white font-bold py-4 rounded-xl text-lg flex items-center justify-center gap-3 transition-all hover:scale-105 active:scale-95 shadow-lg"
          >
            <span className="text-2xl">📱</span>
            Send Order on WhatsApp
          </button>
        </motion.form>
      </div>
    </section>
  )
}
