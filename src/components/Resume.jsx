import { motion } from 'framer-motion';
import { RESUME_DATA } from '../utils/constants';
import { SectionHeader, Badge } from './Common';
import { Briefcase, BookOpen } from 'lucide-react';

const TimelineItem = ({ item, index, isEducation = false }) => {
  const Icon = isEducation ? BookOpen : Briefcase;

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="relative mb-12"
    >
      {/* Timeline Dot */}
      <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 bg-accent-green rounded-full transform md:-translate-x-2 -translate-y-1 z-10">
        <div className="absolute inset-0 bg-accent-green rounded-full animate-pulse opacity-50"></div>
      </div>

      {/* Content */}
      <div className={`md:w-1/2 ml-8 md:ml-0 ${index % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'}`}>
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-bg-secondary border border-border-color rounded-lg p-6 glow-border"
        >
          {/* Header */}
          <div className="flex items-start gap-3 mb-3">
            <Icon className="text-accent-green flex-shrink-0 mt-1" size={20} />
            <div className="flex-1">
              <h3 className="text-xl font-bold text-text-primary">
                {item.company || item.institution}
              </h3>
              <p className="text-accent-green font-mono text-sm">
                {item.position || item.degree}
              </p>
            </div>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap gap-3 mb-4 text-sm text-text-secondary font-mono">
            <span>{item.period || item.year}</span>
            {item.duration && <span>•</span>}
            {item.duration && <span>{item.duration}</span>}
          </div>

          {/* Description */}
          <p className="text-text-secondary mb-4">{item.description || item.achievements?.join(' • ')}</p>

          {/* Responsibilities (for experience) */}
          {item.responsibilities && (
            <div className="mb-4">
              <p className="text-accent-green font-mono text-sm mb-2">Key Achievements</p>
              <ul className="text-text-secondary text-sm space-y-1">
                {item.responsibilities.slice(0, 3).map((resp, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-accent-green">→</span>
                    <span>{resp}</span>
                  </li>
                ))}
                {item.responsibilities.length > 3 && (
                  <li className="text-accent-blue font-mono text-xs">
                    +{item.responsibilities.length - 3} more achievements
                  </li>
                )}
              </ul>
            </div>
          )}

          {/* Technologies */}
          {item.technologies && (
            <div>
              <p className="text-accent-blue font-mono text-sm mb-2">Skills Applied</p>
              <div className="flex flex-wrap gap-2">
                {item.technologies.slice(0, 5).map((tech) => (
                  <Badge key={tech} variant="outline" className="text-xs">
                    {tech}
                  </Badge>
                ))}
                {item.technologies.length > 5 && (
                  <Badge variant="outline" className="text-xs">
                    +{item.technologies.length - 5}
                  </Badge>
                )}
              </div>
            </div>
          )}

          {/* Domains (for experience) */}
          {item.domains && (
            <div className="mt-4 pt-4 border-t border-border-color">
              <p className="text-accent-pink font-mono text-sm mb-2">Domains</p>
              <div className="flex flex-wrap gap-2">
                {item.domains.map((domain) => (
                  <Badge key={domain} variant="secondary" className="text-xs">
                    {domain}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export const Resume = () => {
  return (
    <section id="resume" className="py-24 px-6 bg-bg-primary relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
      <div className="section-kicker mb-4"><span className="text-accent-blue">03</span><span className="accent-rule w-10" /> operating history</div>
        <SectionHeader
          title="Professional Journey"
          subtitle="Experience and Educational Background"
        />

        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-green to-accent-blue"></div>

          {/* Experience Timeline */}
          <div className="mb-20">
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-2xl font-bold font-mono text-accent-green mb-8"
            >
              $ Professional Experience
            </motion.h3>
            {RESUME_DATA.experience_timeline.map((exp, idx) => (
              <TimelineItem key={idx} item={exp} index={idx} />
            ))}
          </div>

          {/* Education Timeline */}
          <div>
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-2xl font-bold font-mono text-accent-blue mb-8"
            >
              $ Education
            </motion.h3>
            {RESUME_DATA.education.map((edu, idx) => (
              <TimelineItem key={idx} item={edu} index={idx} isEducation />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-3 gap-6"
        >
          {Object.entries(RESUME_DATA.stats).map(([key, value]) => (
            <motion.div
              key={key}
              whileHover={{ y: -5 }}
              className="console-surface rounded-xl p-6 text-center glow-border"
            >
              <p className="text-accent-green font-mono text-sm mb-2">{key}</p>
              <p className="text-2xl font-bold text-text-primary">{value}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
