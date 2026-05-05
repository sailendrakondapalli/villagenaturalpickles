import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { products } from '../data/products'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const WHATSAPP_NUMBER = '918143724405'

export default function ProductDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const product = products.find(p => p.slug === slug)

  const [activeVariant, setActiveVariant] = useState(0)
  const [selectedSize, setSelectedSize] = useState(product?.variants[0].prices[0])

  // sync size reset when variant changes
  const handleVariantChange = (i) => {
    setActiveVariant(i)
    setSelectedSize(product.variants[i].prices[0])
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-amber-50 text-center px-4">
        <p className="text-6xl mb-4">🫙</p>
        <h1 className="text-3xl font-bold text-amber-900 mb-2">Product Not Found</h1>
        <p className="text-amber-700 mb-6">We couldn't find that pickle. Try browsing our collection.</p>
        <Link to="/" className="bg-amber-700 text-white px-6 py-3 rounded-full font-bold hover:bg-amber-800 transition">
          ← Back to Home
        </Link>
      </div>
    )
  }

  const currentVariant = product.variants[activeVariant]

  const handleOrder = () => {
    const variantLabel = product.variants.length > 1 ? ` (${currentVariant.label})` : ''
    const msg = encodeURIComponent(
      `Hi, I want to order ${product.name}${variantLabel} - ${selectedSize.weight} (₹${selectedSize.price})`
    )
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank')
  }

  const related = products.filter(p => p.slug !== slug).slice(0, 2)

  return (
    <div className="min-h-screen bg-amber-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 pt-28 pb-20">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-amber-600 mb-8">
          <Link to="/" className="hover:text-amber-900 transition">Home</Link>
          <span>/</span>
          <Link to="/#products" className="hover:text-amber-900 transition">Products</Link>
          <span>/</span>
          <span className="text-amber-900 font-semibold">{product.name}</span>
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-3xl shadow-xl overflow-hidden">
          {/* Image */}
          <motion.div
            className="h-72 md:h-full min-h-[320px] overflow-hidden"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </motion.div>

          {/* Details */}
          <motion.div
            className="p-6 md:p-8 flex flex-col justify-between"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div>
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full">🤲 Homemade</span>
                <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">🌿 No Preservatives</span>
                <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-3 py-1 rounded-full">✅ 100% Natural</span>
              </div>

              <h1 className="font-rustic text-3xl md:text-4xl font-bold text-amber-900 mb-3">{product.name}</h1>
              <p className="text-gray-600 leading-relaxed mb-5">{product.longDescription}</p>

              {/* Highlights */}
              <ul className="grid grid-cols-2 gap-2 mb-6">
                {product.highlights.map(h => (
                  <li key={h} className="flex items-center gap-2 text-sm text-amber-800">
                    <span className="text-green-500">✓</span> {h}
                  </li>
                ))}
              </ul>

              {/* Variant toggle */}
              {product.variants.length > 1 && (
                <div className="mb-5">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Type</p>
                  <div className="flex gap-3">
                    {product.variants.map((v, i) => (
                      <button
                        key={v.label}
                        onClick={() => handleVariantChange(i)}
                        className={`px-5 py-2 rounded-full font-bold border-2 transition-all text-sm ${
                          activeVariant === i
                            ? 'bg-amber-700 border-amber-700 text-white shadow-md'
                            : 'border-amber-300 text-amber-700 hover:border-amber-600'
                        }`}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size selector */}
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Select Size</p>
              <div className="flex gap-3 flex-wrap mb-6">
                {currentVariant.prices.map(p => (
                  <button
                    key={p.weight}
                    onClick={() => setSelectedSize(p)}
                    className={`flex flex-col items-center px-5 py-3 rounded-xl border-2 transition-all ${
                      selectedSize.weight === p.weight
                        ? 'border-amber-600 bg-amber-50 text-amber-800 shadow-md'
                        : 'border-gray-200 text-gray-600 hover:border-amber-400'
                    }`}
                  >
                    <span className="font-bold">{p.weight}</span>
                    <span className="text-sm">₹{p.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price + CTA */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl font-bold text-amber-800">₹{selectedSize.price}</span>
                <span className="text-sm text-gray-400">{selectedSize.weight}</span>
                <span className="ml-auto text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">
                  🚚 Free delivery above ₹499
                </span>
              </div>

              <button
                onClick={handleOrder}
                className="w-full bg-green-500 hover:bg-green-600 active:scale-95 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 text-lg transition-all shadow-lg shadow-green-200 mb-3"
              >
                <span className="text-xl">📱</span> Order on WhatsApp
              </button>

              <button
                onClick={() => navigate(-1)}
                className="w-full border-2 border-amber-300 text-amber-700 hover:bg-amber-50 font-semibold py-3 rounded-2xl transition-all"
              >
                ← Go Back
              </button>
            </div>
          </motion.div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-rustic text-2xl font-bold text-amber-900 mb-6">You might also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map(p => (
                <Link key={p.slug} to={`/product/${p.slug}`}>
                  <motion.div
                    className="bg-white rounded-2xl shadow-md overflow-hidden flex gap-4 hover:shadow-xl transition-all"
                    whileHover={{ y: -4 }}
                  >
                    <img src={p.image} alt={p.name} className="w-28 h-28 object-cover flex-shrink-0" />
                    <div className="p-4 flex flex-col justify-center">
                      <h3 className="font-bold text-amber-900">{p.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">
                        From ₹{p.variants[0].prices[p.variants[0].prices.length - 1].price}
                      </p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}
