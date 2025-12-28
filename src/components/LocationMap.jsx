import { motion } from 'framer-motion'
import { MapPin, Navigation } from 'lucide-react'

const LocationMap = () => {
  // Google Maps embed URL for Vignan Nagar/Marathahalli area
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.5!2d77.7!3d12.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU0JzAwLjAiTiA3N8KwNDInMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"

  return (
    <section id="location" className="py-20 bg-gradient-to-b from-slate-charcoal/5 to-crisp-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-charcoal mb-4">
            Find Us in <span className="text-brushed-gold">Marathahalli</span>
          </h2>
          <p className="text-xl text-slate-charcoal/70 font-sans">
            Serving Vignan Nagar and surrounding areas
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-2 gap-8 items-center"
        >
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-brushed-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-brushed-gold" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-slate-charcoal mb-2">
                  Service Area
                </h3>
                <p className="text-slate-charcoal/70 font-sans">
                  Vignan Nagar, Marathahalli, Bengaluru
                  <br />
                  Karnataka, India
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-brushed-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Navigation className="w-6 h-6 text-brushed-gold" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-slate-charcoal mb-2">
                  Quick Access
                </h3>
                <p className="text-slate-charcoal/70 font-sans mb-4">
                  Easily accessible from all major areas in Marathahalli
                </p>
                <motion.a
                  href="https://maps.google.com/?q=Vignan+Nagar,+Marathahalli,+Bengaluru"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 bg-brushed-gold text-slate-charcoal px-6 py-3 rounded-full font-semibold font-sans hover:bg-brushed-gold/90 transition-colors"
                >
                  Get Directions
                  <Navigation className="w-4 h-4" />
                </motion.a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-brushed-gold/20">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.5!2d77.7!3d12.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU0JzAwLjAiTiA3N8KwNDInMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="400"
              style={{ border: 0, filter: 'grayscale(20%) contrast(1.1)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Darshit Plumbing Location"
              className="w-full"
            ></iframe>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default LocationMap

