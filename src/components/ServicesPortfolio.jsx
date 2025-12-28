import { motion } from 'framer-motion'
import { Wrench, Building2, AlertTriangle, Clock, CheckCircle } from 'lucide-react'

const ServicesPortfolio = () => {
  const services = [
    {
      icon: Building2,
      title: 'Luxury Bathroom Setup',
      description: 'Full fittings and piping in 48 hours. Premium fixtures, precision installation, and flawless finish.',
      features: ['Premium Fixtures', '48-Hour Installation', 'Quality Guarantee'],
      color: 'from-brushed-gold to-brushed-gold/80'
    },
    {
      icon: Building2,
      title: 'Industrial Contracting',
      description: 'Piping for large-scale residential estates. Expert planning and execution for complex projects.',
      features: ['Large-Scale Projects', 'Expert Planning', 'Professional Execution'],
      color: 'from-slate-charcoal to-slate-charcoal/80'
    },
    {
      icon: AlertTriangle,
      title: 'Problem Solving',
      description: 'Expert leak detection and maintenance. Advanced tools and techniques for quick resolution.',
      features: ['Leak Detection', 'Quick Resolution', 'Advanced Tools'],
      color: 'from-brushed-gold to-brushed-gold/80'
    }
  ]

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-crisp-white to-slate-charcoal/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-charcoal mb-4">
            Our <span className="text-brushed-gold">Services</span>
          </h2>
          <p className="text-xl text-slate-charcoal/70 font-sans max-w-2xl mx-auto">
            Precision engineering meets luxury craftsmanship
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-crisp-white rounded-2xl shadow-xl overflow-hidden border border-slate-charcoal/10"
            >
              <div className={`h-2 bg-gradient-to-r ${service.color}`}></div>
              <div className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-brushed-gold to-brushed-gold/80 rounded-full flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-slate-charcoal" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-slate-charcoal mb-4">
                  {service.title}
                </h3>
                <p className="text-slate-charcoal/70 font-sans mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-slate-charcoal/80 font-sans">
                      <CheckCircle className="w-5 h-5 text-brushed-gold flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesPortfolio

