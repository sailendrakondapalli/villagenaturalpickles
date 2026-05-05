import { motion } from 'framer-motion'

const emojiMap = {
  'Lemon Pickle': '🍋',
  'Garlic Pickle': '🧄',
  'Mixed Veg Pickle': '🥗',
  'Chicken Pickle': '🍗',
  'Mutton Pickle': '🥩',
  'Prawn Pickle': '🦐',
}

export default function ComingSoonCard({ name, type }) {
  const emoji = emojiMap[name] || '🫙'
  const isNonVeg = type === 'nonveg'

  return (
    <motion.div
      className="relative bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {/* Blurred content */}
      <div className="blur-sm pointer-events-none">
        <div className={`h-40 flex items-center justify-center text-7xl ${
          isNonVeg ? 'bg-gradient-to-br from-red-200 to-red-400' : 'bg-gradient-to-br from-green-200 to-green-400'
        }`}>
          {emoji}
        </div>
        <div className="p-4">
          <h3 className="font-rustic text-lg font-bold text-gray-700 mb-2">{name}</h3>
          <div className="h-4 bg-gray-200 rounded mb-2 w-3/4" />
          <div className="h-8 bg-gray-200 rounded w-full" />
        </div>
      </div>

      {/* Coming Soon overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 backdrop-blur-[1px]">
        <span className={`text-xs font-bold px-3 py-1 rounded-full mb-2 ${
          isNonVeg ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
        }`}>
          {isNonVeg ? '🍗 Non-Veg' : '🥗 Veg'}
        </span>
        <span className="bg-yellow-400 text-amber-900 font-bold px-4 py-2 rounded-full text-sm shadow-lg">
          ⏳ Coming Soon
        </span>
        <p className="text-white text-xs mt-2 font-medium">{name}</p>
      </div>
    </motion.div>
  )
}
