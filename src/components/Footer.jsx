import { motion } from 'framer-motion';
import { RESUME_DATA, SOCIAL_LINKS } from '../utils/constants';
import { Github, Linkedin, Mail, ArrowRight } from 'lucide-react';

const IconMap = {
  Github,
  Linkedin,
  Mail,
};

export const Footer = () => {
  return (
    <motion.footer
      id="contact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="bg-bg-primary border-t border-border-color"
    >
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-mono text-text-primary mb-4">
            Let&apos;s Build Something <span className="text-accent-green">Amazing</span>
          </h2>
          <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
            Interested in collaborating on cloud infrastructure projects, DevSecOps initiatives, or exploring innovative solutions? Let&apos;s connect.
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="mailto:vaibhav.wazarkar@example.com"
            className="inline-flex items-center gap-2 px-8 py-3 bg-accent-green text-bg-primary rounded-lg font-mono font-semibold hover:bg-accent-blue transition-colors"
          >
            Get In Touch <ArrowRight size={20} />
          </motion.a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center gap-6 mb-12 pb-12 border-b border-border-color"
        >
          {SOCIAL_LINKS.map((link) => {
            const Icon = IconMap[link.icon] || Mail;
            return (
              <motion.a
                key={link.name}
                whileHover={{ scale: 1.2, color: '#00ff88' }}
                whileTap={{ scale: 0.9 }}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-accent-green transition-colors"
                title={link.name}
              >
                <Icon size={28} />
              </motion.a>
            );
          })}
        </motion.div>

        {/* Bottom Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left"
        >
          {/* About */}
          <div>
            <h3 className="text-lg font-bold font-mono text-accent-green mb-2">
              {RESUME_DATA.name}
            </h3>
            <p className="text-text-secondary font-mono text-sm">
              {RESUME_DATA.title}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold font-mono text-accent-blue mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li><a href="#portfolio" className="hover:text-accent-green transition-colors">Portfolio</a></li>
              <li><a href="#resume" className="hover:text-accent-green transition-colors">Resume</a></li>
              <li><a href="#skills" className="hover:text-accent-green transition-colors">Skills</a></li>
            </ul>
          </div>

          {/* Status */}
          <div>
            <h3 className="text-lg font-bold font-mono text-accent-pink mb-2">
              Status
            </h3>
            <p className="text-text-secondary text-sm mb-2">
              <span className="status-indicator mr-2"></span>
              {RESUME_DATA.availability}
            </p>
            <p className="text-text-secondary font-mono text-xs">
              Responding within 24 hours
            </p>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-border-color text-center"
        >
          <p className="text-text-secondary font-mono text-sm">
            © 2024 {RESUME_DATA.name}. All rights reserved. | Crafted with{' '}
            <span className="text-accent-green">☁️</span> and{' '}
            <span className="text-accent-blue">⚡</span>
          </p>
          <p className="text-text-secondary font-mono text-xs mt-2">
            Built with React + Vite + Tailwind CSS
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
};
