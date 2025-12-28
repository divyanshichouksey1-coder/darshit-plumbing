import { motion } from 'framer-motion'
import { AlertCircle } from 'lucide-react'

const EmergencyBanner = () => {
  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-slate-charcoal text-brushed-gold py-2 px-4 text-center text-sm font-medium relative overflow-hidden"
    >
      <div className="flex items-center justify-center gap-2">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [1, 0.7, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <AlertCircle className="w-4 h-4" />
        </motion.div>
        <span>24/7 Emergency Response Available • 3:00 AM Emergency Service • Call Now: 098441 37007</span>
      </div>
      <motion.div
        className="absolute inset-0 bg-brushed-gold opacity-5"
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </motion.div>
  )
}

export default EmergencyBanner

