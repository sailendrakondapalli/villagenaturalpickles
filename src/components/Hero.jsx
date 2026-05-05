import { motion } from 'framer-motion'
import heroBg from '../assets/heropickle.mp4'

const floatingItems = [
  { emoji: '🥭', top: '15%', left: '8%', delay: 0, size: 'text-5xl' },
  { emoji: '🫙', top: '25%', right: '10%', delay: 0.5, size: 'text-6xl' },
  { emoji: '🌶️', top: '60%', left: '5%', delay: 1, size: 'text-4xl' },
  { emoji: '🧄', top: '70%', right: '8%', delay: 1.5, size: 'text-4xl' },
  { emoji: '🍋', top: '40%', left: '3%', delay: 0.8, size: 'text-3xl' },
  { emoji: '🌿', top: '20%', right: '25%', delay: 1.2, size: 'text-3xl' },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={heroBg}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Dark overlay over video */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Floating elements */}
      {floatingItems.map((item, i) => (
        <motion.div
          key={i}
          className={`absolute ${item.size} select-none pointer-events-none`}
          style={{ top: item.top, left: item.left, right: item.right }}
          animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4 + i * 0.5, repeat: Infinity, delay: item.delay, ease: 'easeInOut' }}
        >
          {item.emoji}
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 text-sm px-4 py-1 rounded-full mb-6 tracking-widest uppercase">
            🌿 100% Natural • Handcrafted
          </span>
        </motion.div>

        <motion.h1
          className="font-rustic text-5xl md:text-7xl font-bold text-white mb-4 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Pure Homemade Pickles
          <br />
          <span className="text-yellow-400">from Village Kitchens</span>
        </motion.h1>

        <motion.p
          className="text-amber-200 text-lg md:text-xl mb-8 tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          No Preservatives &nbsp;|&nbsp; 100% Natural &nbsp;|&nbsp; Handcrafted with Love
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a
            href="https://wa.me/918143724405?text=Hi%2C%20I%20want%20to%20order%20pickles"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-full text-lg shadow-2xl transition-all hover:scale-105 hover:shadow-green-500/40"
          >
            <span className="text-2xl">📱</span>
            Order Now on WhatsApp
          </a>
          <a
            href="#products"
            className="inline-flex items-center gap-2 border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-amber-900 font-bold px-8 py-4 rounded-full text-lg transition-all hover:scale-105"
          >
            View Products 🥭
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          className="flex flex-wrap justify-center gap-6 mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          {['🏡 Village Recipe', '🌿 No Preservatives', '🤲 Handcrafted', '✅ Small Batches'].map(badge => (
            <span key={badge} className="bg-white/10 backdrop-blur-sm border border-white/20 text-amber-100 px-4 py-2 rounded-full text-sm">
              {badge}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#fdf6ec" />
        </svg>
      </div>
    </section>
  )
}
