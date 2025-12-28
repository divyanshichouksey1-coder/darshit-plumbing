import { motion } from 'framer-motion'
import { ArrowRight, Clock, Star, Phone } from 'lucide-react'

const Hero = ({ onRequestQuote }) => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1620626011761-996317b8d101?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)',
          }}
        >
          <div className="absolute inset-0 bg-slate-charcoal/70"></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif font-bold text-crisp-white leading-tight"
          >
            Precision Engineering
            <br />
            <span className="text-brushed-gold">for Your Home</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl text-crisp-white/90 font-sans max-w-3xl mx-auto"
          >
            Marathahalli's 4.9-Star Rated Plumbing Experts.
            <br />
            <span className="text-brushed-gold font-semibold">Dedicated. Professional. 24/7 Emergency Support.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-6 text-crisp-white/80"
          >
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-brushed-gold fill-brushed-gold" />
              <span className="font-semibold">4.9 Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-brushed-gold" />
              <span className="font-semibold">24/7 Available</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-brushed-gold" />
              <span className="font-semibold">098441 37007</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRequestQuote}
              className="bg-brushed-gold text-slate-charcoal px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 hover:bg-brushed-gold/90 transition-colors shadow-lg"
            >
              Request a Quote
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.a
              href="tel:09844137007"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-brushed-gold text-brushed-gold px-8 py-4 rounded-full font-bold text-lg hover:bg-brushed-gold hover:text-slate-charcoal transition-colors"
            >
              Call Now
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-brushed-gold rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-brushed-gold rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero

