import { motion } from 'framer-motion'

export default function OfferBanner() {
  return (
    <motion.div
      className="bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white text-center py-3 px-4"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <p className="font-bold text-sm md:text-base tracking-wide">
        🚚 <span className="underline">FREE DELIVERY</span> on Orders Above ₹499 &nbsp;|&nbsp; 📦 Fresh from Village Kitchen &nbsp;|&nbsp; 🌿 100% Natural
      </p>
    </motion.div>
  )
}
