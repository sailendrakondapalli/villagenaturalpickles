import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-amber-50 flex flex-col items-center justify-center text-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-8xl mb-6">🫙</div>
        <h1 className="font-rustic text-6xl font-bold text-amber-900 mb-3">404</h1>
        <h2 className="text-2xl font-semibold text-amber-800 mb-4">Page Not Found</h2>
        <p className="text-amber-600 max-w-sm mx-auto mb-8">
          Looks like this jar is empty! The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-amber-700 hover:bg-amber-800 text-white font-bold px-8 py-4 rounded-full text-lg transition-all hover:scale-105 shadow-lg"
        >
          🏡 Back to Home
        </Link>
      </motion.div>
    </div>
  )
}
