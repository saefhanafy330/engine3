import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import { engines, engineFamilies } from '../data/engines';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BackButton } from '../components/BackButton';

export function EngineFamily() {
  const { familyId } = useParams();
  const family = engineFamilies.find(f => f.id === familyId);
  const familyEngines = engines.filter(e => e.family === familyId);

  if (!family) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p style={{ color: 'var(--white-muted)' }}>Family not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative z-10">
      {/* Header */}
      <section className="py-12 sm:py-24 border-b" style={{ borderColor: 'var(--bg-border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <BackButton to="/" label="Back to Home" />
            
            <Breadcrumbs 
              items={[
                { label: 'Home', href: '/' },
                { label: 'Engines', href: '/#families' },
                { label: family.name }
              ]}
            />
            
            <div
              className="mb-4"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                color: 'var(--orange-accent)',
                textTransform: 'uppercase'
              }}
            >
              Engine Family
            </div>
            <h1
              className="mb-6"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3rem, 8vw, 6rem)',
                letterSpacing: '0.1em',
                color: 'var(--white-primary)'
              }}
            >
              {family.name}
            </h1>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1.25rem',
                color: 'var(--white-muted)',
                maxWidth: '800px'
              }}
            >
              {family.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Engines Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {familyEngines.map((engine, index) => (
              <Link key={engine.id} to={`/engine/${engine.id}`}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="relative overflow-hidden transition-all duration-300 group cursor-pointer"
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--bg-border)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--orange-accent)';
                    e.currentTarget.style.boxShadow = '0 0 40px rgba(249, 115, 22, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--bg-border)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {/* Orange left border */}
                  <div
                    className="absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 opacity-0 group-hover:opacity-100"
                    style={{ background: 'var(--orange-accent)' }}
                  />

                  {/* Engine visual */}
                  <div
                    className="relative aspect-square flex items-center justify-center overflow-hidden"
                    style={{ background: 'var(--bg-primary)' }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '4rem',
                        color: 'var(--white-faint)',
                        letterSpacing: '0.05em'
                      }}
                    >
                      {engine.name}
                    </div>
                    <div
                      className="absolute inset-0 transition-opacity duration-300 opacity-50 group-hover:opacity-80"
                      style={{
                        background: 'radial-gradient(circle at center, transparent 20%, rgba(8, 8, 8, 0.9) 80%)',
                        boxShadow: 'inset 0 0 80px rgba(249, 115, 22, 0.1)'
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Engine name */}
                    <h3
                      className="mb-2"
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.75rem',
                        letterSpacing: '0.05em',
                        color: 'var(--white-primary)'
                      }}
                    >
                      {engine.name}
                    </h3>

                    {/* Configuration */}
                    <div
                      className="mb-4 pb-4 border-b"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: 'var(--white-muted)',
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                        borderColor: 'var(--bg-border)'
                      }}
                    >
                      {engine.configuration}
                    </div>

                    {/* Key specs */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center justify-between">
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--white-faint)' }}>
                          HP RANGE
                        </span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', color: 'var(--orange-accent)' }}>
                          {engine.horsepower.min}-{engine.horsepower.max}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--white-faint)' }}>
                          DISPLACEMENT
                        </span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', color: 'var(--orange-accent)' }}>
                          {engine.displacement.min}-{engine.displacement.max}L
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--white-faint)' }}>
                          FUEL AVG
                        </span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', color: 'var(--orange-accent)' }}>
                          {engine.fuelConsumption.min}-{engine.fuelConsumption.max} L/100km
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end">
                      <div
                        className="flex items-center gap-2 transition-gap duration-300 group-hover:gap-3"
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.75rem',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          color: 'var(--orange-accent)'
                        }}
                      >
                        EXPLORE
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}