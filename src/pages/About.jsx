import { motion } from 'framer-motion'
import { Stethoscope, Award, ShieldCheck, HeartHandshake, Microscope } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import DentistCard from '../components/DentistCard'
import { awards, timeline, galleryImages } from '../data/awards'
import { dentists } from '../data/dentists'

const philosophy = [
  {
    icon: ShieldCheck,
    title: 'Safety-First Standards',
    description: 'We follow rigorous sterilization protocols and use only certified, high-quality dental materials.',
  },
  {
    icon: HeartHandshake,
    title: 'Patient-Centered Care',
    description: 'Every treatment plan is explained clearly and tailored to your comfort, timeline and budget.',
  },
  {
    icon: Microscope,
    title: 'Advanced Technology',
    description: 'Digital X-rays, 3D imaging and modern equipment for precise, minimally invasive treatment.',
  },
]

const clinicGallery = galleryImages.filter((img) => img.category === 'Clinic' || img.category === 'Treatment').slice(0, 6)

export default function About() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Our Story"
        title="About Meridian"
        subtitle="A story of precision, compassion and an unwavering commitment to dental excellence."
        image="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1600&auto=format&fit=crop"
      />

      {/* STORY */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow">Since 2010</span>
            <h2 className="heading-lg text-white mt-6">A Legacy Built on Trust</h2>
            <p className="body-luxe mt-6">
              Meridian began as a bold vision to bring gentle, modern dental care to Mumbai — a place where clinical precision, warm hospitality and calm ambiance converge into a genuinely comfortable experience.
            </p>
            <p className="body-luxe mt-4">
              What started as a two-chair practice in Khar has grown into one of the city&apos;s most trusted dental studios, earning national recognition while staying true to our founding belief: exceptional dental care should never feel intimidating.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            <img
              src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=700&auto=format&fit=crop"
              alt="Dental treatment chair"
              className="rounded-2xl object-cover w-full h-64 mt-8"
            />
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=700&auto=format&fit=crop"
              alt="Clinic interior"
              className="rounded-2xl object-cover w-full h-64"
            />
          </motion.div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="section-padding bg-charcoal-950">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="The Principles That Guide Us"
            description="Three pillars form the foundation of every treatment we provide."
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16">
            {philosophy.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass-panel p-8 text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-white/5 border border-teal-300/30 flex items-center justify-center mb-5">
                  <p.icon className="text-teal-300" size={26} />
                </div>
                <h3 className="font-display text-xl text-white mb-3">{p.title}</h3>
                <p className="text-charcoal-400 font-body text-base">{p.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="section-padding bg-charcoal-900 overflow-hidden">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <span className="eyebrow">Clinical Leadership</span>
            <h2 className="heading-lg text-white mt-6">Dr. Nikhil Wadhwa, Founder</h2>
            <p className="body-luxe mt-6">
              Trained with a fellowship in implantology from Germany, Dr. Wadhwa leads our clinical team with an unwavering dedication to precision and patient comfort. His approach blends advanced surgical technique with genuine, unhurried care.
            </p>
            <div className="flex items-center gap-4 mt-8">
              <div className="w-12 h-12 rounded-full bg-teal-gradient flex items-center justify-center">
                <Stethoscope className="text-charcoal-900" size={22} />
              </div>
              <div>
                <p className="text-white font-display text-lg">Founder & Chief Dental Surgeon</p>
                <p className="text-charcoal-400 text-sm font-sans">Est. 2010 · 17+ Years Experience</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <img
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=900&auto=format&fit=crop"
              alt="Dr. Nikhil Wadhwa, Founder of Meridian"
              className="rounded-2xl object-cover w-full h-[420px]"
            />
          </motion.div>
        </div>
      </section>

      {/* TEAM */}
      <section className="section-padding bg-charcoal-950">
        <div className="container-luxe">
          <SectionHeading eyebrow="Our Team" title="Meet the Dentists" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {dentists.map((dentist, i) => (
              <DentistCard key={dentist.id} dentist={dentist} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CLINIC GALLERY */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe">
          <SectionHeading eyebrow="Behind the Scenes" title="Inside Our Clinic" />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-16">
            {clinicGallery.map((img, i) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-xl overflow-hidden aspect-square"
              >
                <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section-padding bg-charcoal-950">
        <div className="container-luxe">
          <SectionHeading eyebrow="Our Journey" title="A Timeline of Milestones" />
          <div className="mt-20 relative max-w-3xl mx-auto">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-teal-300/60 via-teal-300/30 to-transparent sm:-translate-x-1/2" />
            <div className="space-y-14">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-10 pl-12 sm:pl-0 ${
                    i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse sm:text-right'
                  }`}
                >
                  <div className="absolute left-4 sm:left-1/2 top-1 w-3.5 h-3.5 rounded-full bg-teal-gradient -translate-x-1/2 shadow-teal" />
                  <div className="sm:w-1/2" />
                  <div className="glass-panel p-6 sm:w-1/2">
                    <span className="text-teal-300 font-display text-2xl">{item.year}</span>
                    <h3 className="font-display text-xl text-white mt-1 mb-2">{item.title}</h3>
                    <p className="text-charcoal-400 font-body text-base">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AWARDS */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe">
          <SectionHeading eyebrow="Recognition" title="Awards & Achievements" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {awards.map((award, i) => (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="glass-panel p-7 flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-teal-gradient flex items-center justify-center flex-shrink-0">
                  <Award className="text-charcoal-900" size={22} />
                </div>
                <div>
                  <h3 className="font-display text-lg text-white leading-snug">{award.title}</h3>
                  <p className="text-teal-300 text-xs font-sans uppercase tracking-widest mt-1 mb-2">{award.year} · {award.org}</p>
                  <p className="text-charcoal-400 font-body text-base">{award.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
