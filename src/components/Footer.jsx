export default function Footer() {
  return (
    <footer id="contact" className="bg-amber-950 text-amber-200 py-10 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="text-4xl">🥭</span>
          <div>
            <p className="font-rustic text-yellow-300 font-bold text-xl">Village Natural Pickles</p>
            <p className="text-amber-400 text-xs tracking-widest uppercase">Pure • Natural • Homemade</p>
          </div>
        </div>

        <p className="text-amber-300 mb-6 max-w-md mx-auto text-sm">
          Bringing the authentic taste of village kitchens to your home. Made with love, tradition, and the finest natural ingredients.
        </p>

        <a
          href="https://wa.me/918143724405"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-6 py-3 rounded-full transition-all hover:scale-105 mb-8"
        >
          <span>📱</span> Chat on WhatsApp: +91 81437 24405
        </a>

        <div className="border-t border-amber-800 pt-6 text-amber-500 text-sm">
          <p>Made with ❤️ in Village Style &nbsp;|&nbsp; © 2024 Village Natural Pickles</p>
        </div>
      </div>
    </footer>
  )
}
