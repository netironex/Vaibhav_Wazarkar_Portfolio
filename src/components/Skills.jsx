import { motion } from 'framer-motion';
import { RESUME_DATA } from '../utils/constants';
import { SectionHeader } from './Common';
import { Cloud, Package, Zap, Shield, Code, Database, GitBranch, Wrench } from 'lucide-react';

const IconMap = {
  Cloud,
  Package,
  Zap,
  Shield,
  Code,
  Database,
  GitBranch,
  Wrench,
};

const SkillCategory = ({ category, skills, index }) => {
  const Icon = IconMap[skills.icon] || Code;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="console-surface rounded-xl p-6 glow-border"
    >
      {/* Header with Icon */}
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-accent-green bg-opacity-10 rounded-lg">
          <Icon className="text-accent-green" size={24} />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-text-primary">{category}</h3>
          <p className="text-accent-green font-mono text-xs">{skills.level}</p>
        </div>
      </div>

      {/* Skill Items */}
      <div className="space-y-3">
        {skills.items.map((skill, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (index * 0.1) + (idx * 0.05) }}
            className="group"
          >
            <div className="flex items-center justify-between mb-1">
              <p className="text-text-secondary font-mono text-sm group-hover:text-accent-green transition-colors">
                $ {skill}
              </p>
            </div>
            <div className="h-1 bg-border-color rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ delay: (index * 0.1) + (idx * 0.05) + 0.3, duration: 0.8 }}
                className={`h-full rounded-full ${
                  skills.level === 'Expert'
                    ? 'bg-accent-green'
                    : skills.level === 'Advanced'
                    ? 'bg-accent-blue'
                    : 'bg-accent-pink'
                }`}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const TerminalCommand = ({ command, output, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="mb-4"
  >
    <p className="font-mono text-sm text-text-secondary">
      <span className="text-accent-green">$</span> {command}
    </p>
    <p className="font-mono text-sm text-accent-blue ml-4 mt-1">{output}</p>
  </motion.div>
);

export const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-bg-secondary relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
      <div className="section-kicker mb-4"><span className="text-accent-pink">04</span><span className="accent-rule w-10" /> capability matrix</div>
        <SectionHeader
          title="Technical Skills"
          subtitle="Expert proficiency across cloud, DevSecOps, and infrastructure domains"
        />

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {Object.entries(RESUME_DATA.skills).map(([category, skills], idx) => (
            <SkillCategory key={category} category={category} skills={skills} index={idx} />
          ))}
        </div>

        {/* Terminal Commands Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="console-surface border-2 border-accent-green/60 rounded-xl p-8 font-mono glow-border scanline"
        >
          <h3 className="text-2xl font-bold text-accent-green mb-6">$ whoami --skills</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Cloud & Infrastructure */}
            <div>
              <TerminalCommand
                command="cat ~/skills/cloud.txt"
                output="Azure (Expert) | AWS (Intermediate) | GCP (Fundamentals)"
                delay={0}
              />
              <TerminalCommand
                command="ls ~/expertise/infrastructure"
                output="Terraform, Kubernetes, Docker, Bicep, ARM Templates"
                delay={0.1}
              />
              <TerminalCommand
                command="echo $PLATFORM_EXPERTISE"
                output="Multi-region deployment, Hybrid cloud, Cost optimization"
                delay={0.2}
              />
            </div>

            {/* DevSecOps & Automation */}
            <div>
              <TerminalCommand
                command="cat ~/skills/devsecops.txt"
                output="CI/CD, Snyk, Mend Bolt, Azure Sentinel, SIEM"
                delay={0.3}
              />
              <TerminalCommand
                command="ls ~/tools/automation"
                output="Python, PowerShell, Bash, YAML, Go"
                delay={0.4}
              />
              <TerminalCommand
                command="./verify-proficiency.sh"
                output="✓ Security-first mindset ✓ Production-ready code ✓ IaC best practices"
                delay={0.5}
              />
            </div>
          </div>
        </motion.div>

        {/* Proficiency Chart */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 console-surface rounded-xl p-8"
        >
          <h3 className="text-xl font-bold text-accent-green font-mono mb-6">
            $ proficiency-levels
          </h3>

          <div className="space-y-6">
            {[
              { label: 'Cloud Architecture & Azure', level: 95 },
              { label: 'Kubernetes & Container Orchestration', level: 90 },
              { label: 'Infrastructure as Code (Terraform)', level: 92 },
              { label: 'CI/CD & DevOps Practices', level: 88 },
              { label: 'Security & Compliance', level: 85 },
              { label: 'Python & PowerShell Scripting', level: 87 },
            ].map((skill, idx) => (
              <motion.div key={skill.label} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}>
                <div className="flex justify-between mb-2">
                  <p className="text-text-secondary font-mono text-sm">{skill.label}</p>
                  <p className="text-accent-green font-mono font-bold">{skill.level}%</p>
                </div>
                <div className="h-2 bg-border-color rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 + 0.3, duration: 1 }}
                    className="h-full bg-gradient-to-r from-accent-green to-accent-blue rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
