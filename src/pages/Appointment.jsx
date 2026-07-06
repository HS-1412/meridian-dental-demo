import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Mail, Phone, Stethoscope, Calendar, Clock, MessageSquare, CheckCircle2, Send, Users } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import PageHero from '../components/PageHero'
import { treatments } from '../data/treatmentsData'
import { dentists } from '../data/dentists'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  treatment: '',
  dentist: 'No preference',
  date: '',
  time: '',
  request: '',
}

const timeSlots = ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM']

export default function Appointment() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const today = new Date().toISOString().split('T')[0]

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim() || form.name.trim().length < 2) {
      newErrors.name = 'Please enter your full name.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.'
    }
    if (!/^[\d+\-\s()]{7,20}$/.test(form.phone)) {
      newErrors.phone = 'Please enter a valid phone number.'
    }
    if (!form.treatment) {
      newErrors.treatment = 'Please select a treatment.'
    }
    if (!form.date) {
      newErrors.date = 'Please select a date.'
    }
    if (!form.time) {
      newErrors.time = 'Please select a time.'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      setSubmitted(true)
      setForm(initialForm)
      setTimeout(() => setSubmitted(false), 6000)
    }
  }

  return (
    <PageTransition>
      <PageHero
        eyebrow="Book Your Visit"
        title="Appointment"
        subtitle="Schedule your checkup, treatment or consultation with one of our expert dentists."
        image="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1600&auto=format&fit=crop"
      />

      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            <div>
              <span className="eyebrow">Clinic Experience</span>
              <h2 className="heading-md text-white mt-5">Reserve Your Slot</h2>
              <p className="body-luxe mt-5">
                Whether it&apos;s a routine checkup, a specific treatment, or a smile consultation, our team ensures a calm and comfortable visit.
              </p>
            </div>

            <div className="glass-panel p-6 space-y-5">
              <div className="flex items-start gap-4">
                <Clock className="text-teal-300 mt-1 flex-shrink-0" size={20} />
                <div>
                  <p className="text-white font-sans font-medium">Clinic Hours</p>
                  <p className="text-charcoal-400 font-body text-base">Mon–Sat: 9 AM – 8 PM · Sun: 10 AM – 2 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Users className="text-teal-300 mt-1 flex-shrink-0" size={20} />
                <div>
                  <p className="text-white font-sans font-medium">Family Appointments</p>
                  <p className="text-charcoal-400 font-body text-base">For 3 or more family members, please contact us directly for scheduling.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-teal-300 mt-1 flex-shrink-0" size={20} />
                <div>
                  <p className="text-white font-sans font-medium">Need Assistance?</p>
                  <p className="text-charcoal-400 font-body text-base">+91 98670 12345</p>
                </div>
              </div>
            </div>

            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop"
              alt="Dental clinic interior"
              className="rounded-2xl object-cover w-full h-56"
            />
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <div className="glass-panel p-8 sm:p-10 relative overflow-hidden">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center text-center py-16"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                      className="w-20 h-20 rounded-full bg-teal-gradient flex items-center justify-center mb-6"
                    >
                      <CheckCircle2 className="text-charcoal-900" size={38} />
                    </motion.div>
                    <h3 className="font-display text-2xl sm:text-3xl text-white mb-3">Appointment request received.</h3>
                    <p className="text-charcoal-400 font-body text-lg max-w-md">
                      Thank you for choosing Meridian. Our front desk will confirm your appointment via email shortly.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                    noValidate
                  >
                    <div className="sm:col-span-2">
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <User size={15} className="text-teal-300" /> Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Jane Doe"
                        className="input-luxe"
                      />
                      {errors.name && <p className="text-red-400 text-xs mt-1.5 font-sans">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <Mail size={15} className="text-teal-300" /> Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="jane@example.com"
                        className="input-luxe"
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1.5 font-sans">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <Phone size={15} className="text-teal-300" /> Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98670 12345"
                        className="input-luxe"
                      />
                      {errors.phone && <p className="text-red-400 text-xs mt-1.5 font-sans">{errors.phone}</p>}
                    </div>

                    <div>
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <Stethoscope size={15} className="text-teal-300" /> Treatment
                      </label>
                      <select name="treatment" value={form.treatment} onChange={handleChange} className="input-luxe appearance-none">
                        <option value="" className="bg-charcoal-900">Select a treatment</option>
                        {treatments.map((t) => (
                          <option key={t.id} value={t.name} className="bg-charcoal-900">{t.name}</option>
                        ))}
                      </select>
                      {errors.treatment && <p className="text-red-400 text-xs mt-1.5 font-sans">{errors.treatment}</p>}
                    </div>

                    <div>
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <Users size={15} className="text-teal-300" /> Preferred Dentist
                      </label>
                      <select name="dentist" value={form.dentist} onChange={handleChange} className="input-luxe appearance-none">
                        <option value="No preference" className="bg-charcoal-900">No preference</option>
                        {dentists.map((d) => (
                          <option key={d.id} value={d.name} className="bg-charcoal-900">{d.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <Calendar size={15} className="text-teal-300" /> Date
                      </label>
                      <input
                        type="date"
                        name="date"
                        min={today}
                        value={form.date}
                        onChange={handleChange}
                        className="input-luxe"
                      />
                      {errors.date && <p className="text-red-400 text-xs mt-1.5 font-sans">{errors.date}</p>}
                    </div>

                    <div>
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <Clock size={15} className="text-teal-300" /> Time
                      </label>
                      <select name="time" value={form.time} onChange={handleChange} className="input-luxe appearance-none">
                        <option value="" className="bg-charcoal-900">Select a time</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot} className="bg-charcoal-900">{slot}</option>
                        ))}
                      </select>
                      {errors.time && <p className="text-red-400 text-xs mt-1.5 font-sans">{errors.time}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <MessageSquare size={15} className="text-teal-300" /> Symptoms or Notes (optional)
                      </label>
                      <textarea
                        name="request"
                        value={form.request}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Pain, sensitivity, previous treatment history..."
                        className="input-luxe resize-none"
                      />
                    </div>

                    <div className="sm:col-span-2 mt-2">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="btn-teal w-full sm:w-auto"
                      >
                        Confirm Appointment <Send size={16} />
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
