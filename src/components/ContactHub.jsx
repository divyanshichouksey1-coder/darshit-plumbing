import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { MessageCircle, Phone, MapPin, X } from 'lucide-react'

const ContactHub = () => {
  const [isOpen, setIsOpen] = useState(false)

  const contactOptions = [
    {
      icon: MessageCircle,
      label: 'WhatsApp Us',
      action: () => window.open('https://wa.me/919844137007', '_blank'),
      color: 'bg-green-500'
    },
    {
      icon: Phone,
      label: 'Call Now',
      action: () => window.location.href = 'tel:09844137007',
      color: 'bg-brushed-gold'
    },
    {
      icon: MapPin,
      label: 'Get Directions',
      action: () => window.open('https://maps.google.com/?q=Vignan+Nagar,+Marathahalli,+Bengaluru', '_blank'),
      color: 'bg-slate-charcoal'
    }
  ]

  return (
    <>
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-40 w-16 h-16 bg-brushed-gold rounded-full shadow-2xl flex items-center justify-center text-slate-charcoal hover:bg-brushed-gold/90 transition-colors"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Phone className="w-6 h-6" />
        )}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-32 right-8 z-40 space-y-4"
          >
            {contactOptions.map((option, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.1 }}
                onClick={option.action}
                whileHover={{ scale: 1.05, x: -5 }}
                whileTap={{ scale: 0.95 }}
                className={`${option.color} text-white px-6 py-4 rounded-full shadow-xl flex items-center gap-3 font-semibold font-sans min-w-[180px]`}
              >
                <option.icon className="w-5 h-5" />
                {option.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default ContactHub

