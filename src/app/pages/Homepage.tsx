import { Link } from 'react-router';
import { motion } from 'motion/react';
import { engineFamilies, engines } from '../data/engines';
import { Play } from 'lucide-react';

export function Homepage() {
  const totalEngines = engines.length;
  const totalCars = engines.reduce((acc, engine) => acc + engine.cars.length, 0);

  return (
    <div className="relative z-10">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Animated background grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(var(--bg-border) 1px, transparent 1px),
              linear-gradient(90deg, var(--bg-border) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />

        {/* Vignette */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at center, transparent 0%, rgba(8, 8, 8, 0.8) 100%)'
          }}
        />

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h1
              className="mb-6"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(4rem, 15vw, 12rem)',
                letterSpacing: '0.1em',
                color: 'var(--white-primary)',
                textShadow: '0 0 80px rgba(249, 115, 22, 0.3)'
              }}
            >
              MAKINA
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-12"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.2rem, 3vw, 2rem)',
              letterSpacing: '0.15em',
              color: 'var(--orange-accent)'
            }}
          >
            KNOW YOUR ENGINE
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.125rem',
              color: 'var(--white-muted)',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: '1.8'
            }}
          >
            Where legendary engines meet the cars they power. Premium technical insights crafted for automotive excellence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-16 flex items-center justify-center gap-4"
          >
            <a
              href="#families"
              className="px-8 py-4 transition-all duration-300 hover:shadow-lg"
              style={{
                background: 'var(--orange-accent)',
                color: 'var(--bg-primary)',
                fontFamily: 'var(--font-body)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                fontSize: '0.875rem',
                boxShadow: '0 0 30px rgba(249, 115, 22, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 50px rgba(249, 115, 22, 0.5)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 0 30px rgba(249, 115, 22, 0.3)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Explore Engines
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator removed */}
      </section>

      {/* Stats Bar */}
      <section className="py-12 border-y" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--bg-border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
            {[
              { label: 'Engine Types', value: totalEngines },
              { label: 'Car Models', value: `${totalCars}+` },
              { label: 'Engine Families', value: engineFamilies.length },
              { label: 'Full Spec Database', value: '✓' }
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div
                  className="mb-2"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'clamp(1.5rem, 5vw, 2rem)',
                    color: 'var(--orange-accent)'
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'clamp(0.625rem, 2vw, 0.75rem)',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--white-muted)'
                  }}
                >
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Engine Families Grid */}
      <section id="families" className="py-12 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              letterSpacing: '0.1em',
              color: 'var(--white-primary)'
            }}
          >
            ENGINE FAMILIES
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {engineFamilies.map((family, index) => (
              <Link
                key={family.id}
                to={`/engines/${family.id}`}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="relative p-8 transition-all duration-300 group cursor-pointer overflow-hidden"
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--bg-border)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--orange-accent)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--bg-border)';
                  }}
                >
                  {/* Orange left border on hover */}
                  <div
                    className="absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 opacity-0 group-hover:opacity-100"
                    style={{ background: 'var(--orange-accent)' }}
                  />

                  {/* Icon */}
                  <div
                    className="mb-4 transition-colors"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '3rem',
                      color: 'var(--white-faint)',
                      lineHeight: 1
                    }}
                  >
                    {family.icon}
                  </div>

                  {/* Title */}
                  <h3
                    className="mb-2 transition-colors"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.75rem',
                      letterSpacing: '0.05em',
                      color: 'var(--white-primary)'
                    }}
                  >
                    {family.name}
                  </h3>

                  {/* Description */}
                  <p
                    className="mb-4"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.875rem',
                      color: 'var(--white-muted)',
                      lineHeight: '1.6'
                    }}
                  >
                    {family.description}
                  </p>

                  {/* Count */}
                  <div className="flex items-center justify-between">
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.875rem',
                        color: 'var(--orange-accent)'
                      }}
                    >
                      {family.count} {family.count === 1 ? 'ENGINE' : 'ENGINES'}
                    </span>
                    <Play className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: 'var(--orange-accent)' }} />
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Engine Section */}
      <section className="py-24" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {/* Compare Tool Card */}
            <Link
              to="/compare"
              className="group relative overflow-hidden transition-all duration-500"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--bg-border)',
              }}
            >
              <div className="p-12 relative z-10">
                {/* Icon/Visual */}
                <div className="mb-8 flex gap-4 items-center justify-center">
                  <motion.div
                    className="w-24 h-32 border-2 rounded"
                    style={{ borderColor: 'var(--orange-accent)' }}
                    whileHover={{ scale: 1.05, x: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="h-full flex flex-col justify-between p-2">
                      <div className="h-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded" />
                      <div className="h-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded" style={{ width: '60%' }} />
                      <div className="h-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded" style={{ width: '80%' }} />
                    </div>
                  </motion.div>
                  <div
                    className="text-4xl transition-colors duration-300"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: 'var(--white-faint)'
                    }}
                  >
                    VS
                  </div>
                  <motion.div
                    className="w-24 h-32 border-2 rounded"
                    style={{ borderColor: 'var(--orange-accent)' }}
                    whileHover={{ scale: 1.05, x: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="h-full flex flex-col justify-between p-2">
                      <div className="h-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded" style={{ width: '70%' }} />
                      <div className="h-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded" />
                      <div className="h-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded" style={{ width: '90%' }} />
                    </div>
                  </motion.div>
                </div>

                <div
                  className="mb-4 text-center"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.15em',
                    color: 'var(--orange-accent)',
                    textTransform: 'uppercase'
                  }}
                >
                  Comparison Tool
                </div>

                <h3
                  className="mb-4 text-center"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2.5rem',
                    letterSpacing: '0.05em',
                    color: 'var(--white-primary)'
                  }}
                >
                  COMPARE ENGINES
                </h3>

                <p
                  className="text-center mb-8"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    color: 'var(--white-muted)',
                    lineHeight: '1.8'
                  }}
                >
                  Analyze engines side-by-side with detailed spec comparisons, performance ratings, and technical insights.
                </p>

                <div className="flex justify-center">
                  <span
                    className="inline-block px-6 py-3 border transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(249,115,22,0.6)] group-hover:border-orange-400 group-hover:translate-y-[-2px]"
                    style={{
                      borderColor: 'var(--orange-accent)',
                      color: 'var(--orange-accent)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase'
                    }}
                  >
                    Start Comparing
                  </span>
                </div>
              </div>

              {/* Hover Effect */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at center, rgba(249, 115, 22, 0.1) 0%, transparent 70%)'
                }}
              />
            </Link>

            {/* Glossary Card */}
            <Link
              to="/glossary"
              className="group relative overflow-hidden transition-all duration-500"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--bg-border)',
              }}
            >
              <div className="p-12 relative z-10">
                {/* Icon/Visual */}
                <div className="mb-8 flex justify-center">
                  <div className="relative">
                    <motion.div
                      className="w-48 h-32 border-2 rounded grid grid-cols-3 gap-2 p-4"
                      style={{ borderColor: 'var(--orange-accent)' }}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'].map((letter, i) => (
                        <motion.div
                          key={letter}
                          className="flex items-center justify-center"
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.875rem',
                            color: 'var(--orange-accent)',
                            background: 'rgba(249, 115, 22, 0.1)',
                            borderRadius: '2px'
                          }}
                          initial={{ opacity: 0.3 }}
                          whileHover={{ opacity: 1 }}
                        >
                          {letter}
                        </motion.div>
                      ))}
                    </motion.div>
                  </div>
                </div>

                <div
                  className="mb-4 text-center"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.15em',
                    color: 'var(--orange-accent)',
                    textTransform: 'uppercase'
                  }}
                >
                  Technical Reference
                </div>

                <h3
                  className="mb-4 text-center"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2.5rem',
                    letterSpacing: '0.05em',
                    color: 'var(--white-primary)'
                  }}
                >
                  GLOSSARY
                </h3>

                <p
                  className="text-center mb-8"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    color: 'var(--white-muted)',
                    lineHeight: '1.8'
                  }}
                >
                  Comprehensive A-Z reference of automotive terminology, engine specs, and technical definitions.
                </p>

                <div className="flex justify-center">
                  <span
                    className="inline-block px-6 py-3 border transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(249,115,22,0.6)] group-hover:border-orange-400 group-hover:translate-y-[-2px]"
                    style={{
                      borderColor: 'var(--orange-accent)',
                      color: 'var(--orange-accent)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase'
                    }}
                  >
                    Browse Terms
                  </span>
                </div>
              </div>

              {/* Hover Effect */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at center, rgba(249, 115, 22, 0.1) 0%, transparent 70%)'
                }}
              />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}