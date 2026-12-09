import { motion } from 'framer-motion';
import { RESUME_DATA } from '../utils/constants';
import { Badge } from './Common';
import { ArrowRight, Download } from 'lucide-react';

export const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 px-6 bg-bg-primary min-h-screen flex items-start lg:items-center overflow-hidden scanline">
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="absolute -right-40 top-24 h-96 w-96 rounded-full border border-accent-blue/20 shadow-glow-blue pointer-events-none" />
      <div className="absolute -left-56 bottom-0 h-96 w-96 rounded-full border border-accent-pink/10 pointer-events-none" />
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-1"
          >
            <div className="flex items-center gap-3 mb-7 text-xs font-mono text-text-secondary">
              <span className="text-accent-green">01</span>
              <span className="accent-rule w-16" />
              <span>IDENTITY / CLOUD OPERATIONS</span>
            </div>

            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-6"
            >
              <Badge variant="outline" className="text-accent-green">
                🟢 {RESUME_DATA.availability}
              </Badge>
            </motion.div>

            {/* Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h1 className="text-5xl lg:text-7xl font-bold font-mono text-text-primary mb-2 tracking-tight">
                {RESUME_DATA.name}
              </h1>
              <h2 className="text-3xl lg:text-4xl font-bold font-mono text-accent-green mb-4">
                $ {RESUME_DATA.title}
              </h2>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl lg:text-2xl text-text-secondary mb-6 leading-relaxed max-w-xl"
            >
              {RESUME_DATA.tagline}
            </motion.p>

            <img
              src={`${import.meta.env.BASE_URL}brand-logo.png`}
              alt="Vaibhav Wazarkar, Cloud and DevSecOps"
              className="mb-8 h-auto w-full max-w-[13rem] object-contain drop-shadow-[0_0_32px_rgba(0,191,255,0.16)] lg:hidden"
            />

            {/* Experience & Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-6 mb-8"
            >
              <div className="border-l-2 border-accent-green pl-4">
                <p className="text-text-secondary font-mono text-sm">EXPERIENCE</p>
                <p className="text-2xl font-bold text-accent-green">{RESUME_DATA.experience}</p>
              </div>
              <div className="border-l-2 border-accent-blue pl-4">
                <p className="text-text-secondary font-mono text-sm">SPECIALIZATION</p>
                <p className="text-lg font-bold text-accent-blue">Cloud & DevSecOps</p>
              </div>
              <div className="border-l-2 border-accent-pink pl-4">
                <p className="text-text-secondary font-mono text-sm">EXPERTISE</p>
                <p className="text-lg font-bold text-accent-pink">Azure & Kubernetes</p>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a href="#portfolio" className="font-mono font-semibold rounded-lg transition-all duration-300 px-8 py-3 text-lg bg-accent-green text-bg-primary hover:bg-accent-blue flex items-center justify-center gap-2">
                View Portfolio <ArrowRight size={20} />
              </a>
              <a href="#resume" className="font-mono font-semibold rounded-lg transition-all duration-300 px-8 py-3 text-lg bg-transparent border border-accent-green text-accent-green hover:bg-accent-green hover:text-bg-primary flex items-center justify-center gap-2">
                <Download size={20} /> Resume
              </a>
            </motion.div>

            {/* Quick Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-text-secondary text-sm font-mono mt-8 pt-8 border-t border-border-color max-w-2xl"
            >
              $ whoami<br/>
              <span className="text-accent-green">→ Cloud architect | DevSecOps engineer | Infrastructure automation specialist</span>
            </motion.p>
          </motion.div>

          {/* Right: 3D/Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="hidden items-center justify-center order-2 lg:flex"
          >
            <img
              src={`${import.meta.env.BASE_URL}brand-logo.png`}
              alt="Vaibhav Wazarkar, Cloud and DevSecOps"
              className="h-auto w-full max-w-md object-contain drop-shadow-[0_0_40px_rgba(0,191,255,0.16)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
