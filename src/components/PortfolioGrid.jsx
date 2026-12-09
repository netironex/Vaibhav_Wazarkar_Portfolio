import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RESUME_DATA } from '../utils/constants';
import { Card, SectionHeader, Badge } from './Common';
import { ExternalLink, Github, Award, Server, ShieldCheck } from 'lucide-react';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'Certifications', label: 'Certifications' },
  { id: 'Infrastructure', label: 'Infrastructure' },
  { id: 'DevSecOps', label: 'DevSecOps' },
];

const categoryIcons = {
  Certifications: Award,
  Infrastructure: Server,
  DevSecOps: ShieldCheck,
};

const CertificationCard = ({ cert }) => (
  <motion.div
    layout
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.8 }}
    transition={{ duration: 0.3 }}
  >
    <Card className="project-card h-full flex flex-col items-center text-center p-8 hover:shadow-glow">
      {/* Badge Image Placeholder */}
      <div className="relative w-32 h-32 mb-6 bg-bg-tertiary rounded-full flex items-center justify-center border-2 border-accent-green glow-border overflow-hidden">
        <div className="absolute inset-3 rounded-full border border-accent-green/30 animate-pulse" />
        <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-accent-green/40 bg-bg-primary/70 text-accent-green">
          <Award size={34} strokeWidth={1.5} />
          <span className="mt-2 font-mono text-[10px] tracking-[0.2em]">VERIFIED</span>
        </div>
      </div>

      <h3 className="text-xl font-bold text-text-primary mb-2">{cert.title}</h3>
      <p className="text-accent-green font-mono text-sm mb-4">{cert.issuer}</p>

      {cert.date_earned && (
        <p className="text-text-secondary text-sm mb-4">Earned: {cert.date_earned}</p>
      )}

      <div className="flex flex-wrap gap-2 justify-center mb-6">
        {cert.skills.map((skill) => (
          <Badge key={skill} variant="outline" className="text-xs">
            {skill}
          </Badge>
        ))}
      </div>

      <a
        href={cert.validation_url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-accent-blue hover:text-accent-green transition-colors text-sm font-mono"
      >
        Verify <ExternalLink size={14} />
      </a>
    </Card>
  </motion.div>
);

const ProjectCard = ({ project }) => (
  <motion.div
    layout
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.8 }}
    transition={{ duration: 0.3 }}
  >
    <Card className="project-card h-full flex flex-col hover:shadow-glow-blue">
      {/* Project Type Badge */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2 text-accent-blue font-mono text-xs">
          {(() => { const Icon = categoryIcons[project.category] || Server; return <Icon size={15} />; })()}
          <span>{project.category}</span>
        </div>
        {project.featured && (
          <Badge variant="default" className="text-xs">
            Featured
          </Badge>
        )}
      </div>

      {/* Title & Description */}
      <h3 className="text-xl font-bold text-text-primary mb-2">{project.title}</h3>
      <p className="text-text-secondary text-sm mb-4 flex-grow">
        {project.description}
      </p>

      {/* Technologies */}
      <div className="mb-4">
        <p className="text-accent-green font-mono text-xs mb-2">TECHNOLOGIES</p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map((tech) => (
            <Badge key={tech} variant="outline" className="text-xs">
              {tech}
            </Badge>
          ))}
          {project.technologies.length > 4 && (
            <Badge variant="outline" className="text-xs">
              +{project.technologies.length - 4} more
            </Badge>
          )}
        </div>
      </div>

      {/* Impact */}
      <div className="mb-4 p-3 bg-bg-tertiary/70 rounded-lg border border-white/10">
        <p className="text-accent-blue font-mono text-xs mb-1">IMPACT</p>
        <p className="text-text-secondary text-sm">{project.business_impact}</p>
      </div>

      {/* Links */}
      <div className="flex gap-3 mt-auto pt-4 border-t border-border-color">
        <a
          href={project.github_link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-accent-green hover:text-accent-blue transition-colors text-sm font-mono flex-1 justify-center py-2 border border-border-color rounded hover:bg-bg-tertiary"
        >
          <Github size={16} /> Code
        </a>
      </div>
    </Card>
  </motion.div>
);

export const PortfolioGrid = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  // Combine all projects
  const allProjects = [
    ...RESUME_DATA.certifications.map((cert) => ({ ...cert, category: 'Certifications' })),
    ...RESUME_DATA.infrastructure_projects.map((proj) => ({ ...proj, category: 'Infrastructure' })),
    ...RESUME_DATA.devsecops_projects.map((proj) => ({ ...proj, category: 'DevSecOps' })),
  ];

  // Filter projects
  const filteredProjects = activeFilter === 'all'
    ? allProjects
    : allProjects.filter((proj) => proj.category === activeFilter);

  return (
    <section id="portfolio" className="py-24 px-6 bg-bg-secondary relative overflow-hidden">
      <div className="absolute inset-0 console-grid opacity-20 pointer-events-none" />
      <div className="max-w-7xl mx-auto">
        <div className="section-kicker mb-4"><span className="text-accent-green">02</span><span className="accent-rule w-10" /> selected work</div>
        <SectionHeader
          title="Portfolio"
          subtitle="Certifications, Infrastructure Projects, and DevSecOps Solutions"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px mb-12 overflow-hidden rounded-xl border border-white/10 bg-white/10">
          {[
            ['01', 'Cloud certifications', RESUME_DATA.certifications.length],
            ['02', 'Infrastructure builds', RESUME_DATA.infrastructure_projects.length],
            ['03', 'DevSecOps systems', RESUME_DATA.devsecops_projects.length],
            ['04', 'Years shipping', '4+'],
          ].map(([number, label, value]) => (
            <div key={number} className="console-surface px-4 py-5 md:px-6">
              <p className="text-accent-green font-mono text-xs mb-3">{number}</p>
              <p className="text-2xl font-bold text-text-primary">{value}</p>
              <p className="mt-1 text-xs text-text-secondary font-mono">{label}</p>
            </div>
          ))}
        </div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-3 mb-12 justify-center"
        >
          {FILTER_OPTIONS.map((filter) => {
            const count = filter.id === 'all'
              ? allProjects.length
              : allProjects.filter((project) => project.category === filter.id).length;
            return (
            <motion.button
              key={filter.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(filter.id)}
              className={`
                px-6 py-2 rounded-lg font-mono font-semibold transition-all duration-300
                ${activeFilter === filter.id
                  ? 'bg-accent-green text-bg-primary'
                  : 'border border-white/15 text-text-secondary hover:border-accent-green hover:text-accent-green hover:bg-bg-tertiary'
                }
              `}
            >
              {filter.label} <span className="ml-2 opacity-60">{count}</span>
            </motion.button>
            );
          })}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project) => (
              project.category === 'Certifications' ? (
                <CertificationCard key={project.id} cert={project} />
              ) : (
                <ProjectCard key={project.id} project={project} />
              )
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-text-secondary font-mono">No projects found in this category.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};
