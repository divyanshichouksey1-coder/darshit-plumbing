import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'

const Navbar = ({ onRequestQuote }) => {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-charcoal/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center"
          >
            <h1 className="text-2xl font-serif font-bold text-slate-charcoal">
              Darshit <span className="text-brushed-gold">Plumbing</span>
            </h1>
          </motion.div>
          
          <div className="hidden md:flex items-center gap-6">
            <a href="#services" className="text-slate-charcoal hover:text-brushed-gold transition-colors">
              Services
            </a>
            <a href="#reviews" className="text-slate-charcoal hover:text-brushed-gold transition-colors">
              Reviews
            </a>
            <a href="#location" className="text-slate-charcoal hover:text-brushed-gold transition-colors">
              Location
            </a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRequestQuote}
              className="bg-brushed-gold text-slate-charcoal px-6 py-2 rounded-full font-semibold hover:bg-brushed-gold/90 transition-colors"
            >
              Request Quote
            </motion.button>
          </div>

          <motion.a
            href="tel:09844137007"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="md:hidden flex items-center gap-2 text-brushed-gold"
          >
            <Phone className="w-5 h-5" />
          </motion.a>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar

