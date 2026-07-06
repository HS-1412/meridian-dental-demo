import { motion } from 'framer-motion'
import { ChevronDown, Sparkle, Award, Stethoscope, Instagram, ArrowRight, CalendarCheck } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import TreatmentCard from '../components/TreatmentCard'
import DentistCard from '../components/DentistCard'
import TestimonialCard from '../components/TestimonialCard'
import StatCounter from '../components/StatCounter'
import Newsletter from '../components/Newsletter'
import { treatments } from '../data/treatmentsData'
import { dentists } from '../data/dentists'
import { testimonials } from '../data/testimonials'
import { awards, instagramImages } from '../data/awards'

const featured = treatments.filter((t) => t.popular).slice(0, 4)

export default function Home() {
  return (
    <PageTransition>
      {/* HERO */}
      <section className="relative h-screen min-h-[680px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1920&auto=format&fit=crop"
            alt="Meridian Dental Studio clinic interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/80 via-charcoal-950/50 to-charcoal-950" />
          <div className="absolute inset-0 bg-charcoal-950/30" />
        </div>

        <div className="relative container-luxe pt-16">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="eyebrow"
            >
              Mumbai&apos;s Premium Dental Studio
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="heading-xl text-white mt-6"
            >
              Your Confident <span className="teal-text italic font-normal">Smile</span> Starts Here
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="body-luxe mt-6 max-w-xl"
            >
              Gentle, expert dental care from checkups to complete smile makeovers. Step into Meridian for a calm, modern dental experience.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45 }}
              className="flex flex-wrap gap-4 mt-10"
            >
              <Button to="/appointment" icon={ArrowRight}>Book Appointment</Button>
              <Button to="/treatments" variant="outline">View Treatments</Button>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-charcoal-400 text-xs uppercase tracking-[0.3em] font-sans">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
            <ChevronDown className="text-teal-300" size={22} />
          </motion.div>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="relative bg-charcoal-950 py-16 border-y border-white/10">
        <div className="container-luxe grid grid-cols-2 md:grid-cols-4 gap-10">
          <StatCounter end={13} suffix="+" label="Years of Excellence" />
          <StatCounter end={4} suffix="" label="Expert Dentists" />
          <StatCounter end={30} suffix="k+" label="Patients Treated" />
          <StatCounter end={4} suffix=".9★" label="Rated Clinic" />
        </div>
      </section>

      {/* FEATURED TREATMENTS */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Signature Care"
            title="Most Requested Treatments"
            description="A curated selection of our most trusted treatments, delivered with precision and comfort."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {featured.map((treatment, i) => (
              <TreatmentCard key={treatment.id} treatment={treatment} index={i} />
            ))}
          </div>
          <div className="flex justify-center mt-14">
            <Button to="/treatments" variant="outline" icon={ArrowRight}>Explore All Treatments</Button>
          </div>
        </div>
      </section>

      {/* DENTIST SECTION */}
      <section className="section-padding bg-charcoal-950 overflow-hidden">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=900&auto=format&fit=crop"
                alt="Founder Dr. Nikhil Wadhwa"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-6 glass-panel px-6 py-5 flex items-center gap-4 shadow-teal-lg">
              <Stethoscope className="text-teal-300" size={32} />
              <div>
                <p className="text-white font-display text-lg leading-none">17+ Years</p>
                <p className="text-charcoal-400 text-xs font-sans uppercase tracking-widest mt-1">Clinical Experience</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow">Meet Our Founder</span>
            <h2 className="heading-lg text-white mt-6">Dr. Nikhil Wadhwa</h2>
            <p className="body-luxe mt-6">
              With a fellowship in implantology from Germany and over seventeen years of clinical experience, Dr. Wadhwa founded Meridian to bring world-class, gentle dental care to Mumbai. His philosophy centers on painless treatment and genuine patient comfort.
            </p>
            <p className="body-luxe mt-4">
              &ldquo;A great dental experience shouldn&apos;t be something patients dread. It should be calm, transparent and built entirely around trust.&rdquo;
            </p>
            <div className="mt-8">
              <Button to="/about" variant="outline" icon={ArrowRight}>Our Story</Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* DENTIST TEAM PREVIEW */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Our Team"
            title="Meet the Dentists"
            description="A team of specialists across general, cosmetic, orthodontic and pediatric dentistry."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {dentists.map((dentist, i) => (
              <DentistCard key={dentist.id} dentist={dentist} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* AWARDS */}
      <section className="section-padding bg-charcoal-950">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Recognition"
            title="Awards & Accolades"
            description="Our commitment to clinical excellence has been recognized across the healthcare industry."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {awards.slice(0, 3).map((award, i) => (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass-panel p-8 text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-teal-gradient flex items-center justify-center mb-5">
                  <Award className="text-charcoal-900" size={28} />
                </div>
                <h3 className="font-display text-xl text-white mb-1">{award.title}</h3>
                <p className="text-teal-300 text-sm font-sans uppercase tracking-widest mb-3">{award.year} · {award.org}</p>
                <p className="text-charcoal-400 font-body text-base">{award.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Patient Stories"
            title="What Our Patients Say"
            description="Every review reflects the care and precision behind every appointment."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="section-padding bg-charcoal-950">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Follow Along"
            title={
              <span className="flex items-center gap-3 justify-center">
                <Instagram className="text-teal-300" size={30} /> @meridiandental
              </span>
            }
            description="Get a behind-the-scenes look at our clinic, our team and our patient transformations."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-16">
            {instagramImages.map((src, i) => (
              <motion.a
                key={i}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ scale: 1.05 }}
                className="relative aspect-square rounded-xl overflow-hidden group"
              >
                <img src={src} alt={`Instagram post ${i + 1}`} loading="lazy" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-charcoal-950/0 group-hover:bg-charcoal-950/50 transition-all duration-300 flex items-center justify-center">
                  <Instagram className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={22} />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="pb-24 sm:pb-32 bg-charcoal-900">
        <div className="container-luxe">
          <Newsletter />
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1581585095682-3a6c95b57b47?q=80&w=1600&auto=format&fit=crop"
            alt="Bright confident smile"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal-950/85" />
        </div>
        <div className="relative container-luxe text-center flex flex-col items-center gap-6">
          <Sparkle className="text-teal-300" size={40} />
          <h2 className="heading-lg text-white max-w-2xl">Ready to Transform Your Smile?</h2>
          <Button to="/appointment" icon={ArrowRight}>Book Appointment</Button>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-charcoal-400 font-sans text-xs uppercase tracking-widest">Or book instantly via</span>
            <a
              href="https://www.practo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-charcoal-200 text-xs font-sans uppercase tracking-wider hover:text-teal-300 hover:border-teal-300/60 transition-all duration-300"
            >
              <CalendarCheck size={13} /> Practo
            </a>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
