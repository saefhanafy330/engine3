import { useState } from 'react';
import { motion } from 'motion/react';
import { engines } from '../data/engines';
import { ChevronDown, Check, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BackButton } from '../components/BackButton';

export function Compare() {
  const [engineA, setEngineA] = useState<string>('');
  const [engineB, setEngineB] = useState<string>('');

  const selectedEngineA = engines.find(e => e.id === engineA);
  const selectedEngineB = engines.find(e => e.id === engineB);

  const showComparison = selectedEngineA && selectedEngineB;

  const getWinner = (a: number, b: number, higherBetter: boolean = true) => {
    if (a === b) return 'tie';
    if (higherBetter) return a > b ? 'a' : 'b';
    return a < b ? 'a' : 'b';
  };

  return (
    <div className="min-h-screen relative z-10 py-8 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 sm:mb-16"
        >
          <BackButton to="/" label="Back to Home" />
          
          <Breadcrumbs 
            items={[
              { label: 'Home', href: '/' },
              { label: 'Compare' }
            ]}
          />
          
          <div className="text-center">
            <h1
              className="mb-6"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3rem, 8vw, 5rem)',
                letterSpacing: '0.1em',
                color: 'var(--white-primary)'
              }}
            >
              COMPARE ENGINES
            </h1>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1.125rem',
                color: 'var(--white-muted)',
                maxWidth: '600px',
                margin: '0 auto'
              }}
            >
              Select two engines to compare their specifications, performance ratings, and characteristics side by side.
            </p>
          </div>
        </motion.div>

        {/* Engine Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Engine A Selector */}
          <div>
            <label
              className="block mb-3"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                color: 'var(--orange-accent)',
                textTransform: 'uppercase'
              }}
            >
              Engine A
            </label>
            <div className="relative">
              <select
                value={engineA}
                onChange={(e) => setEngineA(e.target.value)}
                className="w-full px-4 py-3 appearance-none cursor-pointer transition-colors"
                style={{
                  background: 'var(--bg-card)',
                  border: '2px solid var(--bg-border)',
                  color: 'var(--white-primary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.875rem'
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = 'var(--orange-accent)'}
                onBlur={(e) => e.currentTarget.style.borderColor = 'var(--bg-border)'}
              >
                <option value="">Select an engine...</option>
                {engines.map((engine) => (
                  <option key={engine.id} value={engine.id}>
                    {engine.name} - {engine.configuration}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'var(--orange-accent)' }}
              />
            </div>
          </div>

          {/* Engine B Selector */}
          <div>
            <label
              className="block mb-3"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                color: 'var(--orange-accent)',
                textTransform: 'uppercase'
              }}
            >
              Engine B
            </label>
            <div className="relative">
              <select
                value={engineB}
                onChange={(e) => setEngineB(e.target.value)}
                className="w-full px-4 py-3 appearance-none cursor-pointer transition-colors"
                style={{
                  background: 'var(--bg-card)',
                  border: '2px solid var(--bg-border)',
                  color: 'var(--white-primary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.875rem'
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = 'var(--orange-accent)'}
                onBlur={(e) => e.currentTarget.style.borderColor = 'var(--bg-border)'}
              >
                <option value="">Select an engine...</option>
                {engines.map((engine) => (
                  <option key={engine.id} value={engine.id}>
                    {engine.name} - {engine.configuration}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'var(--orange-accent)' }}
              />
            </div>
          </div>
        </div>

        {/* Comparison Results */}
        {showComparison && selectedEngineA && selectedEngineB && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Engine Headers */}
            <div className="grid grid-cols-2 gap-8 mb-12">
              <div className="text-center p-8" style={{ background: 'var(--bg-card)', border: '1px solid var(--bg-border)' }}>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                    letterSpacing: '0.1em',
                    color: 'var(--white-primary)',
                    marginBottom: '0.5rem'
                  }}
                >
                  {selectedEngineA.name}
                </h2>
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--white-muted)',
                    letterSpacing: '0.05em'
                  }}
                >
                  {selectedEngineA.configuration}
                </p>
              </div>

              <div className="text-center p-8" style={{ background: 'var(--bg-card)', border: '1px solid var(--bg-border)' }}>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                    letterSpacing: '0.1em',
                    color: 'var(--white-primary)',
                    marginBottom: '0.5rem'
                  }}
                >
                  {selectedEngineB.name}
                </h2>
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--white-muted)',
                    letterSpacing: '0.05em'
                  }}
                >
                  {selectedEngineB.configuration}
                </p>
              </div>
            </div>

            {/* Specifications Comparison */}
            <div className="mb-12">
              <h3
                className="mb-6 text-center"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2rem',
                  letterSpacing: '0.1em',
                  color: 'var(--white-primary)'
                }}
              >
                SPECIFICATIONS
              </h3>

              <div className="space-y-4">
                {[
                  {
                    label: 'Cylinders',
                    valueA: selectedEngineA.cylinders || 0,
                    valueB: selectedEngineB.cylinders || 0,
                    displayA: selectedEngineA.cylinders || 'Rotary',
                    displayB: selectedEngineB.cylinders || 'Rotary',
                    higherBetter: true
                  },
                  {
                    label: 'Max Horsepower',
                    valueA: selectedEngineA.horsepower.max,
                    valueB: selectedEngineB.horsepower.max,
                    displayA: `${selectedEngineA.horsepower.max} HP`,
                    displayB: `${selectedEngineB.horsepower.max} HP`,
                    higherBetter: true
                  },
                  {
                    label: 'Max Torque',
                    valueA: selectedEngineA.torque.max,
                    valueB: selectedEngineB.torque.max,
                    displayA: `${selectedEngineA.torque.max} Nm`,
                    displayB: `${selectedEngineB.torque.max} Nm`,
                    higherBetter: true
                  },
                  {
                    label: 'Max Displacement',
                    valueA: selectedEngineA.displacement.max,
                    valueB: selectedEngineB.displacement.max,
                    displayA: `${selectedEngineA.displacement.max}L`,
                    displayB: `${selectedEngineB.displacement.max}L`,
                    higherBetter: true
                  },
                  {
                    label: 'Fuel Efficiency (Best)',
                    valueA: selectedEngineA.fuelConsumption.min,
                    valueB: selectedEngineB.fuelConsumption.min,
                    displayA: `${selectedEngineA.fuelConsumption.min} L/100km`,
                    displayB: `${selectedEngineB.fuelConsumption.min} L/100km`,
                    higherBetter: false
                  }
                ].map((spec, index) => {
                  const winner = getWinner(spec.valueA, spec.valueB, spec.higherBetter);

                  return (
                    <motion.div
                      key={spec.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="grid grid-cols-3 gap-4 items-center p-4"
                      style={{
                        background: 'var(--bg-card)',
                        border: '1px solid var(--bg-border)'
                      }}
                    >
                      <div
                        className="text-center relative"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '1rem',
                          color: winner === 'a' ? 'var(--orange-accent)' : 'var(--white-muted)'
                        }}
                      >
                        {winner === 'a' && (
                          <Check className="inline-block w-5 h-5 mr-2" style={{ color: 'var(--orange-accent)' }} />
                        )}
                        {spec.displayA}
                      </div>

                      <div
                        className="text-center"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.75rem',
                          letterSpacing: '0.1em',
                          color: 'var(--white-primary)',
                          textTransform: 'uppercase'
                        }}
                      >
                        {spec.label}
                      </div>

                      <div
                        className="text-center relative"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '1rem',
                          color: winner === 'b' ? 'var(--orange-accent)' : 'var(--white-muted)'
                        }}
                      >
                        {winner === 'b' && (
                          <Check className="inline-block w-5 h-5 mr-2" style={{ color: 'var(--orange-accent)' }} />
                        )}
                        {spec.displayB}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Performance Ratings Comparison */}
            <div className="mb-12">
              <h3
                className="mb-6 text-center"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2rem',
                  letterSpacing: '0.1em',
                  color: 'var(--white-primary)'
                }}
              >
                PERFORMANCE RATINGS
              </h3>

              <div className="space-y-4">
                {[
                  { label: 'Power Output', keyA: selectedEngineA.ratings.power, keyB: selectedEngineB.ratings.power },
                  { label: 'Fuel Efficiency', keyA: selectedEngineA.ratings.efficiency, keyB: selectedEngineB.ratings.efficiency },
                  { label: 'Smoothness', keyA: selectedEngineA.ratings.smoothness, keyB: selectedEngineB.ratings.smoothness },
                  { label: 'Reliability', keyA: selectedEngineA.ratings.reliability, keyB: selectedEngineB.ratings.reliability },
                  { label: 'Sound Rating', keyA: selectedEngineA.ratings.sound, keyB: selectedEngineB.ratings.sound },
                  { label: 'Tuning Potential', keyA: selectedEngineA.ratings.tuning, keyB: selectedEngineB.ratings.tuning }
                ].map((rating, index) => {
                  const winner = getWinner(rating.keyA, rating.keyB);

                  return (
                    <motion.div
                      key={rating.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="p-4"
                      style={{
                        background: 'var(--bg-card)',
                        border: '1px solid var(--bg-border)'
                      }}
                    >
                      <div
                        className="mb-3 text-center"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.875rem',
                          letterSpacing: '0.05em',
                          color: 'var(--white-primary)',
                          textTransform: 'uppercase'
                        }}
                      >
                        {rating.label}
                      </div>

                      <div className="grid grid-cols-2 gap-8">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.875rem',
                                color: winner === 'a' ? 'var(--orange-accent)' : 'var(--white-muted)'
                              }}
                            >
                              {rating.keyA}/10
                            </span>
                            {winner === 'a' && (
                              <Check className="w-4 h-4" style={{ color: 'var(--orange-accent)' }} />
                            )}
                          </div>
                          <div className="h-2" style={{ background: 'var(--bg-border)' }}>
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${rating.keyA * 10}%` }}
                              transition={{ duration: 1, delay: index * 0.1 }}
                              className="h-full"
                              style={{
                                background: winner === 'a' ? 'var(--orange-accent)' : 'var(--white-faint)'
                              }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.875rem',
                                color: winner === 'b' ? 'var(--orange-accent)' : 'var(--white-muted)'
                              }}
                            >
                              {rating.keyB}/10
                            </span>
                            {winner === 'b' && (
                              <Check className="w-4 h-4" style={{ color: 'var(--orange-accent)' }} />
                            )}
                          </div>
                          <div className="h-2" style={{ background: 'var(--bg-border)' }}>
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${rating.keyB * 10}%` }}
                              transition={{ duration: 1, delay: index * 0.1 }}
                              className="h-full"
                              style={{
                                background: winner === 'b' ? 'var(--orange-accent)' : 'var(--white-faint)'
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* Empty State */}
        {!showComparison && (
          <div className="text-center py-20">
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '4rem',
                color: 'var(--white-faint)',
                marginBottom: '1rem'
              }}
            >
              VS
            </div>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1rem',
                color: 'var(--white-muted)'
              }}
            >
              Select two engines above to begin comparison
            </p>
          </div>
        )}
      </div>
    </div>
  );
}