import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, CalendarCheck } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import PageHero from '../components/PageHero'
import TreatmentCard from '../components/TreatmentCard'
import { categories, treatments } from '../data/treatmentsData'

export default function Treatments() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')

  const filteredItems = useMemo(() => {
    return treatments.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory
      const matchesQuery = item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      return matchesCategory && matchesQuery
    })
  }, [activeCategory, query])

  return (
    <PageTransition>
      <PageHero
        eyebrow="Comprehensive Dental Care"
        title="Our Treatments"
        subtitle="A complete menu of general, cosmetic, orthodontic and surgical treatments for every smile."
        image="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1600&auto=format&fit=crop"
      />

      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe">
          {/* Search + Filters */}
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between mb-14">
            <div className="relative w-full lg:max-w-sm">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-400" size={18} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search treatments..."
                className="input-luxe pl-11"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap justify-center">
              <SlidersHorizontal className="text-teal-300 mr-1 hidden sm:block" size={18} />
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-sans uppercase tracking-wider transition-all duration-300 border ${
                    activeCategory === cat
                      ? 'bg-teal-gradient text-charcoal-900 border-transparent font-semibold'
                      : 'border-white/15 text-charcoal-300 hover:border-teal-300/50 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Results count */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            <p className="text-charcoal-400 font-sans text-sm">
              Showing <span className="text-teal-300">{filteredItems.length}</span> {filteredItems.length === 1 ? 'treatment' : 'treatments'} · Prices in ₹ (INR)
            </p>
            <div className="flex items-center gap-2 text-charcoal-400 font-sans text-xs uppercase tracking-wider">
              <span>Book instantly via</span>
              <a href="https://www.practo.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-teal-300 hover:text-teal-200 transition-colors">
                <CalendarCheck size={13} /> Practo
              </a>
            </div>
          </div>

          {/* Grid */}
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((treatment, i) => (
                <TreatmentCard key={treatment.id} treatment={treatment} index={i} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <p className="font-display text-2xl text-charcoal-300 mb-2">No treatments found</p>
              <p className="text-charcoal-500 font-body text-lg">Try adjusting your search or filters.</p>
            </motion.div>
          )}
        </div>
      </section>
    </PageTransition>
  )
}
