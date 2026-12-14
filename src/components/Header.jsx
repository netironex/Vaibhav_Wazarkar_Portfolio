import { motion } from 'framer-motion';
import { SOCIAL_LINKS, NAVIGATION } from '../utils/constants';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const logoUrl = `${import.meta.env.BASE_URL}vaibhav-logo.webp`;

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <>
      {/* Top Status Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-0 w-full bg-bg-primary/90 border-b border-border-color backdrop-blur-xl z-50"
      >
        <div className="absolute bottom-0 left-0 h-px bg-accent-green shadow-glow transition-[width] duration-150" style={{ width: `${scrollProgress}%` }} />
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          {/* Left: System Status */}
          <div className="flex items-center gap-3">
            <a href="#home" className="shrink-0 md:hidden" aria-label="Vaibhav Wazarkar home">
              <img
                src={logoUrl}
                alt="Vaibhav Wazarkar - Cloud and DevSecOps"
                width="112"
                height="98"
                decoding="async"
                fetchPriority="high"
                className="h-10 w-16 object-contain"
              />
            </a>
            <div className="status-indicator"></div>
            <span className="text-text-secondary text-xs font-mono md:text-sm">
              OPERATOR CONSOLE v1.0
            </span>
          </div>

          {/* Center: Status Message */}
          <div className="hidden md:block text-center">
            <p className="text-text-secondary text-sm font-mono">
              $ <span className="text-accent-green">System Status:</span> ONLINE
            </p>
          </div>

          {/* Right: Actions */}
          <div className="hidden md:flex items-center gap-6">
            <a
              href={SOCIAL_LINKS[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-accent-green transition-colors text-sm font-mono"
            >
              GitHub
            </a>
            <a
              href={SOCIAL_LINKS[1].url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-accent-green transition-colors text-sm font-mono"
            >
              LinkedIn
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-accent-green"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.div>

      {/* Navigation Bar */}
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`fixed top-24 md:top-16 w-full md:w-[calc(100%-3rem)] md:max-w-7xl md:left-1/2 md:-translate-x-1/2 md:mt-3 md:rounded-2xl md:border ${!isOpen ? 'hidden md:block' : 'block'} bg-bg-secondary/90 border-b border-border-color backdrop-blur-xl z-40 shadow-2xl`}
      >
        <div className="max-w-7xl mx-auto px-6 py-2 md:py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="hidden md:block shrink-0" aria-label="Vaibhav Wazarkar home">
              <img
                src={logoUrl}
                alt="Vaibhav Wazarkar - Cloud and DevSecOps"
                width="112"
                height="98"
                decoding="async"
                fetchPriority="high"
                className="h-12 w-36 object-contain"
              />
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {NAVIGATION.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-text-secondary hover:text-accent-green transition-colors font-mono text-sm"
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:vaibhav.wazarkar@example.com"
              className="hidden md:inline-block px-6 py-2 bg-accent-green text-bg-primary rounded-lg font-mono font-semibold hover:bg-accent-blue transition-colors"
            >
              Get In Touch
            </motion.a>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden mt-4 flex flex-col gap-4"
            >
              {NAVIGATION.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-text-secondary hover:text-accent-green font-mono text-sm"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <a
                href="mailto:vaibhav.wazarkar@example.com"
                className="px-6 py-2 bg-accent-green text-bg-primary rounded-lg font-mono font-semibold text-center"
                onClick={() => setIsOpen(false)}
              >
                Get In Touch
              </a>
            </motion.div>
          )}
        </div>
      </motion.nav>
    </>
  );
};
