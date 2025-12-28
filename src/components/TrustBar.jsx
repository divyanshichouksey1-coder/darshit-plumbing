import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const TrustBar = () => {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      rating: 5,
      text: 'Hardworking people with excellent service. They fixed my bathroom leak in no time!',
      verified: true
    },
    {
      name: 'Priya Sharma',
      rating: 5,
      text: 'Reasonable service charge and very professional. Highly recommend for any plumbing work.',
      verified: true
    },
    {
      name: 'Amit Patel',
      rating: 5,
      text: 'Came at 3 AM for emergency service. True professionals who care about their customers.',
      verified: true
    }
  ]

  return (
    <section id="reviews" className="py-20 bg-slate-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-crisp-white mb-4">
            Verified <span className="text-brushed-gold">Reviews</span>
          </h2>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-8 h-8 text-brushed-gold fill-brushed-gold" />
              ))}
            </div>
            <div className="text-crisp-white">
              <span className="text-3xl font-bold font-serif">4.9</span>
              <span className="text-crisp-white/70 font-sans ml-2">/ 5.0</span>
            </div>
          </div>
          <p className="text-xl text-crisp-white/80 font-sans">
            118+ Verified Reviews from Marathahalli Homeowners
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-crisp-white/10 backdrop-blur-sm rounded-2xl p-8 border border-brushed-gold/20"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-brushed-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Quote className="w-6 h-6 text-brushed-gold" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-brushed-gold fill-brushed-gold" />
                    ))}
                  </div>
                  <p className="text-crisp-white font-semibold font-sans">{testimonial.name}</p>
                  {testimonial.verified && (
                    <span className="text-xs text-brushed-gold font-sans">✓ Verified Customer</span>
                  )}
                </div>
              </div>
              <p className="text-crisp-white/90 font-sans leading-relaxed italic">
                "{testimonial.text}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustBar

