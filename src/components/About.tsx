'use client';

import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Briefcase, 
  Lightbulb, 
  Target, 
  Brain,
  Globe,
  Award,
  BookOpen
} from 'lucide-react';
import { BackgroundEffects } from './BackgroundEffects';

const aboutData = {
  summary: `Experienced Branding and Business Consultant with over a decade of expertise in crafting and implementing strategic brand initiatives that enhance market positioning and catalyze business expansion. Proficient in devising captivating brand identities, conducting comprehensive market research, and nurturing client relationships. Demonstrated success in delivering innovative, audience-centric solutions that align with business goals.`,
  highlights: [
    { icon: Brain, label: 'Strategic Vision', desc: 'Brand development & market positioning for FMCG & Tech', color: 'var(--neon-green)' },
    { icon: Target, label: 'Execution Excellence', desc: '200% market share growth for Jentl organic brand', color: 'var(--gold)' },
    { icon: Globe, label: 'Global Operations', desc: 'Led cross-functional teams across India & international markets', color: 'var(--neon-green)' },
    { icon: Award, label: 'Compliance & Quality', desc: '30% defect reduction via QA protocols & metrology standards', color: 'var(--gold)' },
    { icon: Lightbulb, label: 'AI & Innovation', desc: 'Building AI agent infrastructure for eCommerce at eGAS', color: 'var(--neon-green)' },
    { icon: BookOpen, label: 'Thought Leadership', desc: '50+ articles on branding, marketing, AI & business strategy', color: 'var(--gold)' },
  ],
  education: [
    {
      degree: "Master's in Luxury and Fashion Management",
      school: "SKEMA Business School",
      location: "France",
      year: "2013 - 2014",
      icon: GraduationCap,
    },
    {
      degree: "Bachelor's in Information Technology",
      school: "University",
      location: "India",
      year: "2010 - 2013",
      icon: GraduationCap,
    },
  ],
  philosophy: [
    "Brand is not a logo—it's the sum of every interaction a customer has with your business",
    "Data-driven creativity: the best strategies emerge at the intersection of analytics and intuition",
    "Sustainable growth comes from authentic storytelling, not short-term tactics",
    "Technology should amplify human connection, not replace it",
  ],
};

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <BackgroundEffects />
      <div className="container-max px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <span className="text-xs font-mono text-[var(--neon-green)] tracking-widest uppercase mb-4 inline-block">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            The <span className="text-gradient-neon">Intersection</span> of Brand, Business & Technology
          </h2>
          <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed">
            {aboutData.summary}
          </p>
        </motion.div>

        {/* Highlights Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
        >
          {aboutData.highlights.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card p-6 glow-border group"
            >
              <div 
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all group-hover:scale-110"
                style={{ background: `linear-gradient(135deg, ${item.color}20, ${item.color}40)`, border: `1px solid ${item.color}40` }}
              >
                <item.icon className="w-7 h-7" style={{ color: item.color }} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold mb-2">{item.label}</h3>
              <p className="text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Education & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card p-8 glow-border"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--neon-green)20, var(--neon-green)40)', border: '1px solid var(--neon-green)40' }}>
                <GraduationCap className="w-5 h-5 text-[var(--neon-green)]" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold">Education</h3>
            </div>
            <div className="relative pl-6 border-l border-[var(--border-color)]">
              {aboutData.education.map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="relative mb-8 last:mb-0"
                >
                  <div className="absolute left-[-22px] top-1 w-4 h-4 rounded-full border-2" style={{ borderColor: 'var(--neon-green)', background: 'var(--bg-primary)' }} />
                  <div className="absolute left-[-22px] top-5 h-full w-0.5" style={{ background: 'linear-gradient(to bottom, var(--neon-green), transparent)' }} />
                  <h4 className="text-lg font-semibold mb-1">{edu.degree}</h4>
                  <p className="text-[var(--text-muted)] text-sm mb-1">{edu.school}</p>
                  <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
                    <span>{edu.location}</span>
                    <span>•</span>
                    <span>{edu.year}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="glass-card p-8 glow-border"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--gold)20, var(--gold)40)', border: '1px solid var(--gold)40' }}>
                <Lightbulb className="w-5 h-5 text-[var(--gold)]" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold">Core Philosophy</h3>
            </div>
            <div className="space-y-4">
              {aboutData.philosophy.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-4 p-4 rounded-xl transition-all hover:bg-[var(--bg-tertiary)]"
                >
                  <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ background: 'var(--neon-green)' }} />
                  <p className="text-[var(--text-secondary)] leading-relaxed">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}