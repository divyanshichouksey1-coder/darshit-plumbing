import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { CheckCircle2, Clock } from 'lucide-react'

const StatusWidget = () => {
  const [isOpen, setIsOpen] = useState(true)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date()
      setCurrentTime(now)
      const hour = now.getHours()
      // Open at 6:00 AM, but always show 24/7 emergency support
      setIsOpen(hour >= 6 || hour < 6)
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <div className="bg-gradient-to-r from-slate-charcoal to-slate-charcoal/90 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {isOpen ? (
                <CheckCircle2 className="w-8 h-8 text-brushed-gold" />
              ) : (
                <Clock className="w-8 h-8 text-brushed-gold" />
              )}
            </motion.div>
            <div>
              <h3 className="text-xl font-serif font-bold text-crisp-white">
                {isOpen ? 'Open Now' : 'Emergency Service Available'}
              </h3>
              <p className="text-crisp-white/80 font-sans">
                24/7 Emergency Support Available • Regular Hours: 6:00 AM - 10:00 PM
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-brushed-gold font-bold text-lg font-sans">
              Currently On-Call
            </p>
            <p className="text-crisp-white/60 text-sm font-sans">
              Available for Bookings
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default StatusWidget

