import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { glossaryTerms } from '../data/engines';
import { Search } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BackButton } from '../components/BackButton';

export function Glossary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLetter, setActiveLetter] = useState<string>('all');

  const allLetters = glossaryTerms.map(g => g.letter);

  const filteredTerms = glossaryTerms
    .map(group => ({
      ...group,
      terms: group.terms.filter(term =>
        term.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
        term.definition.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }))
    .filter(group =>
      (activeLetter === 'all' || group.letter === activeLetter) &&
      group.terms.length > 0
    );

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
              { label: 'Glossary' }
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
              GLOSSARY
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
              Technical terms and definitions from the world of internal combustion engines.
            </p>
          </div>
        </motion.div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--white-muted)' }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search terms and definitions..."
              className="w-full pl-12 pr-4 py-4 transition-colors"
              style={{
                background: 'var(--bg-card)',
                border: '2px solid var(--bg-border)',
                color: 'var(--white-primary)',
                fontFamily: 'var(--font-body)',
                fontSize: '1rem'
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = 'var(--orange-accent)'}
              onBlur={(e) => e.currentTarget.style.borderColor = 'var(--bg-border)'}
            />
          </div>
        </div>

        {/* Letter Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          <button
            onClick={() => setActiveLetter('all')}
            className="px-4 py-2 transition-all duration-300"
            style={{
              background: activeLetter === 'all' ? 'var(--orange-accent)' : 'var(--bg-card)',
              color: activeLetter === 'all' ? 'var(--bg-primary)' : 'var(--white-muted)',
              border: '1px solid',
              borderColor: activeLetter === 'all' ? 'var(--orange-accent)' : 'var(--bg-border)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.875rem',
              letterSpacing: '0.1em'
            }}
          >
            ALL
          </button>
          {allLetters.map((letter) => (
            <button
              key={letter}
              onClick={() => setActiveLetter(letter)}
              className="px-4 py-2 transition-all duration-300"
              style={{
                background: activeLetter === letter ? 'var(--orange-accent)' : 'var(--bg-card)',
                color: activeLetter === letter ? 'var(--bg-primary)' : 'var(--white-muted)',
                border: '1px solid',
                borderColor: activeLetter === letter ? 'var(--orange-accent)' : 'var(--bg-border)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.875rem',
                letterSpacing: '0.1em',
                minWidth: '48px'
              }}
            >
              {letter}
            </button>
          ))}
        </div>

        {/* Terms Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredTerms.map((group, groupIndex) => (
            <div key={group.letter}>
              {group.terms.map((term, termIndex) => (
                <motion.div
                  key={term.term}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: (groupIndex * group.terms.length + termIndex) * 0.05 }}
                  className="mb-6 p-6 transition-all duration-300 hover:-translate-y-1"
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
                  {/* Term */}
                  <h3
                    className="mb-3"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.5rem',
                      letterSpacing: '0.05em',
                      color: 'var(--orange-accent)'
                    }}
                  >
                    {term.term}
                  </h3>

                  {/* Definition */}
                  <p
                    className="mb-4"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.95rem',
                      color: 'var(--white-primary)',
                      lineHeight: '1.7'
                    }}
                  >
                    {term.definition}
                  </p>

                  {/* Found in */}
                  {term.engines && term.engines.length > 0 && (
                    <div>
                      <div
                        className="mb-2"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.75rem',
                          letterSpacing: '0.1em',
                          color: 'var(--white-faint)',
                          textTransform: 'uppercase'
                        }}
                      >
                        Found in:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {term.engines.map((engineId) => (
                          <Link
                            key={engineId}
                            to={`/engine/${engineId}`}
                            className="px-3 py-1 transition-all duration-300 hover:scale-105"
                            style={{
                              background: 'var(--bg-secondary)',
                              border: '1px solid var(--bg-border)',
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.75rem',
                              color: 'var(--white-muted)',
                              textTransform: 'uppercase',
                              letterSpacing: '0.05em'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.borderColor = 'var(--orange-accent)';
                              e.currentTarget.style.color = 'var(--orange-accent)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.borderColor = 'var(--bg-border)';
                              e.currentTarget.style.color = 'var(--white-muted)';
                            }}
                          >
                            {engineId}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredTerms.length === 0 && (
          <div className="text-center py-20">
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1rem',
                color: 'var(--white-muted)'
              }}
            >
              No terms found matching your search.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}