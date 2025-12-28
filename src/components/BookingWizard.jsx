import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { X, Upload, ArrowRight, CheckCircle } from 'lucide-react'

const BookingWizard = ({ onClose }) => {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    problemType: '',
    description: '',
    photo: null,
    name: '',
    phone: '',
    address: ''
  })
  const [photoPreview, setPhotoPreview] = useState(null)

  const problemTypes = [
    { id: 'leakage', label: 'Leakage', icon: '💧' },
    { id: 'installation', label: 'New Installation', icon: '🔧' },
    { id: 'maintenance', label: 'Maintenance', icon: '🛠️' }
  ]

  const handlePhotoChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFormData({ ...formData, photo: file })
      const reader = new FileReader()
      reader.onloadend = () => {
        setPhotoPreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData)
    setStep(4) // Show success message
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-charcoal/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-crisp-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        >
          <div className="sticky top-0 bg-crisp-white border-b border-slate-charcoal/10 p-6 flex justify-between items-center">
            <h2 className="text-2xl font-serif font-bold text-slate-charcoal">
              Request a Quote
            </h2>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-slate-charcoal/10 hover:bg-slate-charcoal/20 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-slate-charcoal" />
            </button>
          </div>

          <div className="p-8">
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-serif font-bold text-slate-charcoal mb-6">
                  What service do you need?
                </h3>
                <div className="grid gap-4">
                  {problemTypes.map((type) => (
                    <motion.button
                      key={type.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setFormData({ ...formData, problemType: type.id })
                        setStep(2)
                      }}
                      className="p-6 rounded-xl border-2 border-slate-charcoal/20 hover:border-brushed-gold hover:bg-brushed-gold/5 transition-all text-left"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-3xl">{type.icon}</span>
                        <span className="text-lg font-sans font-semibold text-slate-charcoal">
                          {type.label}
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <button
                  onClick={() => setStep(1)}
                  className="text-brushed-gold hover:text-brushed-gold/80 font-sans mb-4"
                >
                  ← Back
                </button>
                <h3 className="text-xl font-serif font-bold text-slate-charcoal mb-6">
                  Tell us more about the issue
                </h3>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the problem or service needed..."
                  className="w-full p-4 rounded-xl border-2 border-slate-charcoal/20 focus:border-brushed-gold focus:outline-none font-sans min-h-[120px]"
                />
                <div className="space-y-4">
                  <label className="block">
                    <span className="text-slate-charcoal font-sans font-semibold mb-2 block">
                      Upload a photo (optional)
                    </span>
                    <div className="border-2 border-dashed border-slate-charcoal/20 rounded-xl p-8 text-center hover:border-brushed-gold transition-colors cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                        className="hidden"
                        id="photo-upload"
                      />
                      <label htmlFor="photo-upload" className="cursor-pointer">
                        {photoPreview ? (
                          <img src={photoPreview} alt="Preview" className="max-h-48 mx-auto rounded-lg" />
                        ) : (
                          <div className="space-y-2">
                            <Upload className="w-12 h-12 text-slate-charcoal/40 mx-auto" />
                            <p className="text-slate-charcoal/60 font-sans">Click to upload or drag and drop</p>
                          </div>
                        )}
                      </label>
                    </div>
                  </label>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStep(3)}
                  disabled={!formData.description}
                  className="w-full bg-brushed-gold text-slate-charcoal py-4 rounded-xl font-bold font-sans flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <button
                  onClick={() => setStep(2)}
                  className="text-brushed-gold hover:text-brushed-gold/80 font-sans mb-4"
                >
                  ← Back
                </button>
                <h3 className="text-xl font-serif font-bold text-slate-charcoal mb-6">
                  Your contact information
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full p-4 rounded-xl border-2 border-slate-charcoal/20 focus:border-brushed-gold focus:outline-none font-sans"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="w-full p-4 rounded-xl border-2 border-slate-charcoal/20 focus:border-brushed-gold focus:outline-none font-sans"
                  />
                  <textarea
                    placeholder="Service Address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    required
                    className="w-full p-4 rounded-xl border-2 border-slate-charcoal/20 focus:border-brushed-gold focus:outline-none font-sans min-h-[100px]"
                  />
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-brushed-gold text-slate-charcoal py-4 rounded-xl font-bold font-sans"
                  >
                    Submit Request
                  </motion.button>
                </form>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="w-20 h-20 bg-brushed-gold/20 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle className="w-12 h-12 text-brushed-gold" />
                </motion.div>
                <h3 className="text-2xl font-serif font-bold text-slate-charcoal mb-4">
                  Request Submitted!
                </h3>
                <p className="text-slate-charcoal/70 font-sans mb-8">
                  We'll contact you within 30 minutes to discuss your requirements.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="bg-brushed-gold text-slate-charcoal px-8 py-3 rounded-xl font-bold font-sans"
                >
                  Close
                </motion.button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default BookingWizard

