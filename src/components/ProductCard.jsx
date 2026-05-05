import { motion } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ProductCard({ slug, name, image, variants }) {
  const navigate = useNavigate()
  const [activeVariant, setActiveVariant] = useState(0)
  const prices = variants[activeVariant].prices

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-md overflow-hidden border border-amber-100 cursor-pointer group"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      onClick={() => navigate('/product/' + slug)}
    >
      <div className="relative h-52 overflow-hidden bg-amber-50">
        <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          <span className="bg-white/90 text-amber-800 text-xs font-bold px-2 py-1 rounded-full shadow">Homemade</span>
          <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow">No Preservatives</span>
        </div>
      </div>
      <div className="p-4" onClick={function(e){ e.stopPropagation() }}>
        <h3 className="font-rustic text-lg font-bold text-amber-900 mb-3">{name}</h3>
        {variants.length > 1 && (
          <div className="flex gap-2 mb-3">
            {variants.map(function(v, i){ return (
              <button
                key={v.label}
                onClick={function(){ setActiveVariant(i) }}
                className={activeVariant === i ? 'px-3 py-1 rounded-full text-xs font-bold border-2 bg-amber-700 border-amber-700 text-white' : 'px-3 py-1 rounded-full text-xs font-bold border-2 border-amber-300 text-amber-700'}
              >
                {v.label}
              </button>
            )})}
          </div>
        )}
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-amber-800">
            Rs.{prices[prices.length - 1].price}
            <span className="text-sm font-normal text-gray-400 ml-1">onwards</span>
          </span>
          <span className="text-xs text-amber-600 border border-amber-300 px-2 py-1 rounded-full">View Details</span>
        </div>
      </div>
    </motion.div>
  )
}