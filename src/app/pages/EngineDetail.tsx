import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import { engines, engineFamilies } from '../data/engines';
import { X, ChevronRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BackButton } from '../components/BackButton';

export function EngineDetail() {
  const { engineId } = useParams();
  const engine = engines.find(e => e.id === engineId);
  const [selectedPart, setSelectedPart] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  if (!engine) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p style={{ color: 'var(--white-muted)' }}>Engine not found</p>
      </div>
    );
  }

  const family = engineFamilies.find(f => f.id === engine.family);
  const categories = ['all', ...Array.from(new Set(engine.cars.map(c => c.category)))];
  const filteredCars = activeCategory === 'all'
    ? engine.cars
    : engine.cars.filter(c => c.category === activeCategory);

  const selectedPartData = engine.parts.find(p => p.id === selectedPart);

  return (
    <div className="min-h-screen relative z-10 pb-20">
      {/* Hero Section */}
      <section className="py-12 sm:py-24 border-b" style={{ borderColor: 'var(--bg-border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <BackButton to={`/engines/${engine.family}`} label="Back to Family" />
            
            <Breadcrumbs 
              items={[
                { label: 'Home', href: '/' },
                { label: 'Engines', href: '/#families' },
                { label: family?.name || 'Unknown', href: `/engines/${engine.family}` },
                { label: engine.name }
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
              {engine.family} Family · {engine.cylinders} Cylinders
            </div>
            <h1
              className="mb-6"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(4rem, 10vw, 8rem)',
                letterSpacing: '0.1em',
                color: 'var(--white-primary)'
              }}
            >
              {engine.name}
            </h1>
            <p
              className="mb-8"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1.25rem',
                color: 'var(--white-muted)',
                maxWidth: '800px',
                lineHeight: '1.8'
              }}
            >
              {engine.description}
            </p>

            {/* Quick Specs Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
              {[
                { label: 'CYLINDERS', value: engine.cylinders },
                { label: 'DISP', value: `${engine.displacement.min}–${engine.displacement.max}L` },
                { label: 'HP', value: `${engine.horsepower.min}–${engine.horsepower.max}` },
                { label: 'TORQUE', value: `${engine.torque.min}–${engine.torque.max}Nm` },
                { label: 'FUEL', value: `${engine.fuelConsumption.min}–${engine.fuelConsumption.max} L/100km` }
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="px-4 py-4 text-center transition-all duration-300 hover:scale-105"
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--bg-border)',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--orange-accent)';
                    e.currentTarget.style.boxShadow = '0 4px 16px rgba(249, 115, 22, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--bg-border)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.3)';
                  }}
                >
                  <div 
                    className="mb-2"
                    style={{ 
                      color: 'var(--white-faint)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.625rem',
                      letterSpacing: '0.1em'
                    }}
                  >
                    {spec.label}
                  </div>
                  <div 
                    style={{ 
                      color: 'var(--orange-accent)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1rem',
                      fontWeight: '600'
                    }}
                  >
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interactive 3D View */}
      <section className="py-8 sm:py-12 lg:py-16" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2
            className="mb-8 sm:mb-12 text-center"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.5rem, 5vw, 3rem)',
              letterSpacing: '0.1em',
              color: 'var(--white-primary)'
            }}
          >
            INTERACTIVE VIEW
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* 3D Engine View */}
            <div className="lg:col-span-2">
              <div
                className="relative aspect-video flex items-center justify-center"
                style={{
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--bg-border)'
                }}
              >
                {/* Engine visualization */}
                <div
                  className="px-4"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2rem, 8vw, 8rem)',
                    color: 'var(--white-faint)',
                    letterSpacing: '0.05em',
                    textAlign: 'center',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    maxWidth: '100%'
                  }}
                >
                  {engine.name}
                </div>

                {/* Hotspots */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-full h-full max-w-lg">
                    {engine.parts.slice(0, 8).map((part, index) => {
                      const angle = (index / engine.parts.slice(0, 8).length) * Math.PI * 2;
                      const radius = 40;
                      const x = 50 + radius * Math.cos(angle);
                      const y = 50 + radius * Math.sin(angle);

                      return (
                        <motion.button
                          key={part.id}
                          className="absolute w-3 h-3 sm:w-4 sm:h-4 rounded-full cursor-pointer"
                          style={{
                            left: `${x}%`,
                            top: `${y}%`,
                            background: 'var(--orange-accent)',
                            boxShadow: '0 0 20px rgba(249, 115, 22, 0.5)',
                            transform: 'translate(-50%, -50%)'
                          }}
                          animate={{
                            scale: [1, 1.3, 1],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: index * 0.2
                          }}
                          onClick={() => setSelectedPart(part.id)}
                          whileHover={{ scale: 1.5 }}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Glow effect */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at center, transparent 30%, rgba(8, 8, 8, 0.8) 70%)',
                    boxShadow: 'inset 0 0 100px rgba(249, 115, 22, 0.15)'
                  }}
                />
              </div>

              <p
                className="mt-3 sm:mt-4 text-center px-4"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'clamp(0.625rem, 2vw, 0.75rem)',
                  color: 'var(--white-muted)',
                  letterSpacing: '0.05em'
                }}
              >
                Click on the hotspots to learn about engine components
              </p>
            </div>

            {/* Parts List */}
            <div>
              <h3
                className="mb-3 sm:mb-4"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1rem, 3vw, 1.25rem)',
                  letterSpacing: '0.05em',
                  color: 'var(--white-primary)'
                }}
              >
                COMPONENTS
              </h3>
              <div className="space-y-2">
                {engine.parts.slice(0, 8).map((part) => (
                  <button
                    key={part.id}
                    onClick={() => setSelectedPart(part.id)}
                    className="w-full text-left px-3 sm:px-4 py-2 sm:py-3 transition-all duration-300"
                    style={{
                      background: selectedPart === part.id ? 'var(--bg-primary)' : 'var(--bg-card)',
                      border: '1px solid',
                      borderColor: selectedPart === part.id ? 'var(--orange-accent)' : 'var(--bg-border)',
                      color: selectedPart === part.id ? 'var(--orange-accent)' : 'var(--white-muted)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'clamp(0.75rem, 2vw, 0.875rem)'
                    }}
                  >
                    {part.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Part Detail Panel */}
      {selectedPartData && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          style={{ background: 'rgba(8, 8, 8, 0.9)' }}
          onClick={() => setSelectedPart(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative max-w-2xl w-full p-8"
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--orange-accent)',
              boxShadow: '0 0 60px rgba(249, 115, 22, 0.3)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPart(null)}
              className="absolute top-4 right-4 p-2 transition-colors"
              style={{ color: 'var(--white-muted)' }}
            >
              <X className="w-6 h-6" />
            </button>

            <h3
              className="mb-4"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2rem',
                letterSpacing: '0.05em',
                color: 'var(--orange-accent)'
              }}
            >
              {selectedPartData.name}
            </h3>

            <p
              className="mb-6"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1.125rem',
                color: 'var(--white-primary)',
                lineHeight: '1.8'
              }}
            >
              {selectedPartData.description}
            </p>

            <div
              className="p-4"
              style={{
                background: 'var(--bg-secondary)',
                borderLeft: '3px solid var(--orange-accent)'
              }}
            >
              <div
                className="mb-2"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--orange-accent)',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase'
                }}
              >
                Fun Fact
              </div>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  color: 'var(--white-muted)',
                  lineHeight: '1.6'
                }}
              >
                {selectedPartData.funFact}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Performance Ratings */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2
            className="mb-12 text-center"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              letterSpacing: '0.1em',
              color: 'var(--white-primary)'
            }}
          >
            PERFORMANCE RATINGS
          </h2>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              { label: 'Power Output', value: engine.ratings.power },
              { label: 'Fuel Efficiency', value: engine.ratings.efficiency },
              { label: 'Smoothness', value: engine.ratings.smoothness },
              { label: 'Reliability', value: engine.ratings.reliability },
              { label: 'Sound Rating', value: engine.ratings.sound },
              { label: 'Tuning Potential', value: engine.ratings.tuning }
            ].map((rating, index) => (
              <motion.div
                key={rating.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.875rem',
                      color: 'var(--white-primary)',
                      letterSpacing: '0.05em'
                    }}
                  >
                    {rating.label}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.875rem',
                      color: 'var(--orange-accent)'
                    }}
                  >
                    {rating.value}/10
                  </span>
                </div>
                <div
                  className="h-2 relative overflow-hidden"
                  style={{ background: 'var(--bg-border)' }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${rating.value * 10}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.3, ease: 'easeOut' }}
                    className="h-full"
                    style={{
                      background: 'var(--orange-accent)',
                      boxShadow: '0 0 20px rgba(249, 115, 22, 0.5)'
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cars Database */}
      <section className="py-16" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <h2
            className="mb-12 text-center"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              letterSpacing: '0.1em',
              color: 'var(--white-primary)'
            }}
          >
            CARS WITH THIS ENGINE
          </h2>

          {/* Category tabs */}
          <div className="flex flex-wrap gap-3 mb-8 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className="px-6 py-2 transition-all duration-300"
                style={{
                  background: activeCategory === category ? 'var(--orange-accent)' : 'var(--bg-card)',
                  color: activeCategory === category ? 'var(--bg-primary)' : 'var(--white-muted)',
                  border: '1px solid',
                  borderColor: activeCategory === category ? 'var(--orange-accent)' : 'var(--bg-border)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase'
                }}
              >
                {category.replace('-', ' ')}
              </button>
            ))}
          </div>

          {/* Cars list */}
          <div className="space-y-3">
            {filteredCars.map((car, index) => (
              <motion.div
                key={`${car.name}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 items-center"
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--bg-border)'
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '1rem',
                      color: 'var(--white-primary)'
                    }}
                  >
                    {car.name}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--white-muted)'
                    }}
                  >
                    {car.yearRange}
                  </div>
                </div>

                <div className="text-center">
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.25rem',
                      color: 'var(--orange-accent)'
                    }}
                  >
                    {car.horsepower} HP
                  </div>
                </div>

                <div className="text-center">
                  <div
                    className="inline-block px-3 py-1"
                    style={{
                      background: 'var(--bg-secondary)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--white-muted)',
                      textTransform: 'uppercase'
                    }}
                  >
                    {car.category.replace('-', ' ')}
                  </div>
                </div>

                <div className="text-right">
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.875rem',
                      color: 'var(--white-primary)'
                    }}
                  >
                    {car.priceRange}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compare CTA */}
      <section className="py-16" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h3
            className="mb-4"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.5rem, 4vw, 2rem)',
              letterSpacing: '0.1em',
              color: 'var(--white-primary)'
            }}
          >
            COMPARE WITH OTHER ENGINES
          </h3>
          <p
            className="mb-8"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              color: 'var(--white-muted)'
            }}
          >
            See how this engine stacks up against others
          </p>
          <Link
            to="/compare"
            className="inline-flex items-center gap-2 px-6 py-3 border transition-all duration-300"
            style={{
              borderColor: 'var(--orange-accent)',
              color: 'var(--orange-accent)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.875rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--orange-accent)';
              e.currentTarget.style.color = 'var(--bg-primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--orange-accent)';
            }}
          >
            Go to Compare Tool
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}