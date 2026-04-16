import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router';
import { Cog, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Layout() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/compare', label: 'Compare' },
    { path: '/glossary', label: 'Glossary' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b" style={{
        background: 'rgba(8, 8, 8, 0.95)',
        backdropFilter: 'blur(10px)',
        borderColor: 'var(--bg-border)'
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group">
            <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center" style={{ color: 'var(--orange-accent)' }}>
              <Cog className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <span
              className="tracking-wider transition-colors"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.125rem, 4vw, 1.5rem)',
                color: 'var(--white-primary)'
              }}
            >
              MAKINA
            </span>
          </Link>

          {/* Desktop Nav Links - Hidden on mobile (< 794px) */}
          <div className="hidden min-[794px]:flex items-center gap-6 lg:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="relative py-1 transition-colors"
                style={{
                  color: isActive(item.path) ? 'var(--orange-accent)' : 'var(--white-muted)',
                  fontSize: '0.875rem',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  fontFamily: 'var(--font-mono)'
                }}
                onMouseEnter={(e) => {
                  if (!isActive(item.path)) {
                    e.currentTarget.style.color = 'var(--orange-accent)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive(item.path)) {
                    e.currentTarget.style.color = 'var(--white-muted)';
                  }
                }}
              >
                {item.label}
                {isActive(item.path) && (
                  <div
                    className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                    style={{ background: 'var(--orange-accent)' }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button - Shown on mobile (< 794px) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-[794px]:hidden p-2 transition-colors"
            style={{ color: mobileMenuOpen ? 'var(--orange-accent)' : 'var(--white-muted)' }}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu - Shown on mobile (< 794px) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="min-[794px]:hidden border-t overflow-hidden"
              style={{
                background: 'rgba(8, 8, 8, 0.98)',
                borderColor: 'var(--bg-border)'
              }}
            >
              <div className="px-4 py-6 space-y-4">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      to={item.path}
                      className="block py-3 px-4 transition-all duration-300"
                      style={{
                        color: isActive(item.path) ? 'var(--bg-primary)' : 'var(--white-primary)',
                        background: isActive(item.path) ? 'var(--orange-accent)' : 'var(--bg-card)',
                        border: '1px solid',
                        borderColor: isActive(item.path) ? 'var(--orange-accent)' : 'var(--bg-border)',
                        fontSize: '0.875rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        fontFamily: 'var(--font-mono)'
                      }}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="pt-16">
        <Outlet />
      </main>

      {/* Background Effects */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 20% 30%, rgba(249, 115, 22, 0.03) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(249, 115, 22, 0.03) 0%, transparent 50%)
          `,
          zIndex: 1
        }}
      />
    </div>
  );
}