'use client';

import { motion } from 'framer-motion';
import { 
  Code, 
  Brain, 
  TrendingUp, 
  Users,
  Lightbulb,
  Globe,
  Award,
  BookOpen,
  Zap,
  Database,
  Cpu,
  Palette,
  Shield
} from 'lucide-react';
import { BackgroundEffects } from './BackgroundEffects';

const skillCategories = [
  {
    category: "Leadership & Strategy",
    icon: TrendingUp,
    color: "var(--gold)",
    skills: [
      { name: "P&L Management", level: 95 },
      { name: "Brand Strategy & Positioning", level: 95 },
      { name: "Go-to-Market Strategy", level: 90 },
      { name: "Market Analysis & Research", level: 90 },
      { name: "Cross-Functional Team Leadership", level: 90 },
      { name: "Business Development & Partnerships", level: 85 },
      { name: "Organizational Scaling", level: 85 },
    ],
  },
  {
    category: "Technology & AI",
    icon: Cpu,
    color: "var(--neon-green)",
    skills: [
      { name: "AI Agent Architecture", level: 85 },
      { name: "Next.js / React / TypeScript", level: 80 },
      { name: "System Design & Architecture", level: 85 },
      { name: "Cloud Infrastructure (AWS)", level: 80 },
      { name: "Database Design (PostgreSQL, Redis)", level: 75 },
      { name: "API Design & Integration", level: 80 },
      { name: "DevOps / CI/CD / Kubernetes", level: 70 },
    ],
  },
  {
    category: "Product & Marketing",
    icon: Lightbulb,
    color: "var(--neon-green)",
    skills: [
      { name: "Product Strategy & Roadmapping", level: 90 },
      { name: "eCommerce & Marketplace Operations", level: 95 },
      { name: "Digital Marketing & Growth", level: 85 },
      { name: "A/B Testing & Optimization", level: 85 },
      { name: "Customer Journey Mapping", level: 90 },
      { name: "Data-Driven Decision Making", level: 90 },
      { name: "Content Strategy & SEO", level: 80 },
    ],
  },
  {
    category: "Brand & Creative",
    icon: Palette,
    color: "var(--gold)",
    skills: [
      { name: "Brand Identity Development", level: 95 },
      { name: "Consumer Psychology & Behavior", level: 90 },
      { name: "Creative Direction", level: 85 },
      { name: "Storytelling & Narrative Design", level: 90 },
      { name: "Visual Design Systems", level: 75 },
      { name: "Media & PR Strategy", level: 80 },
    ],
  },
  {
    category: "Operations & Compliance",
    icon: Shield,
    color: "var(--neon-green)",
    skills: [
      { name: "Regulatory Compliance (Metrology, FDA)", level: 90 },
      { name: "Quality Assurance & Control", level: 90 },
      { name: "Supply Chain Management", level: 85 },
      { name: "Trademark & IP Management", level: 85 },
      { name: "International Trade & Import/Export", level: 80 },
      { name: "Vendor & Supplier Management", level: 85 },
    ],
  },
];

const certifications = [
  { name: "Master's in Luxury & Fashion Management", issuer: "SKEMA Business School, France", year: "2014" },
  { name: "Bachelor's in Information Technology", issuer: "University", year: "2013" },
  { name: "AWS Certified Solutions Architect", issuer: "Amazon Web Services", year: "2024" },
  { name: "AI/ML Specialization", issuer: "Continuous Learning", year: "2024-2025" },
];

export function Skills() {
  return (
    <section id="skills" className="section-padding relative">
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
            Expertise
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            <span className="text-gradient-neon">Technical</span> Depth, <span className="text-gradient-gold">Strategic</span> Vision
          </h2>
          <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed">
            A rare combination of deep technical expertise and executive-level business acumen. 
            From writing production code to managing P&Ls, from architecting AI systems to building beloved brands.
          </p>
        </motion.div>

        {/* Skill Categories */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20"
        >
          {skillCategories.map((cat, catIndex) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
              className="glass-card p-6 glow-border"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${cat.color}20, ${cat.color}40)`, border: `1px solid ${cat.color}40` }}>
                  <cat.icon className="w-5 h-5" style={{ color: cat.color }} aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold">{cat.category}</h3>
              </div>
              <div className="space-y-5">
                {cat.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: catIndex * 0.1 + index * 0.05 }}
                    className="group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm">{skill.name}</span>
                      <span className="text-xs font-mono" style={{ color: cat.color }}>{skill.level}%</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--bg-tertiary)' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: catIndex * 0.1 + index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full transition-all"
                        style={{ background: `linear-gradient(90deg, ${cat.color}, ${cat.color}80)` }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold text-center mb-10 flex items-center justify-center gap-3">
            <Award className="w-6 h-6 text-[var(--gold)]" aria-hidden="true" />
            Education & Certifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 glow-border text-center group"
              >
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all group-hover:scale-110" style={{ background: 'linear-gradient(135deg, var(--gold)20, var(--neon-green)20)', border: '1px solid var(--gold)40' }}>
                  <Award className="w-7 h-7 text-[var(--gold)]" aria-hidden="true" />
                </div>
                <h4 className="font-semibold mb-2">{cert.name}</h4>
                <p className="text-[var(--text-muted)] text-sm mb-1">{cert.issuer}</p>
                <p className="text-xs font-mono text-[var(--gold)]">{cert.year}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tools & Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="glass-card p-8 glow-border"
        >
          <h3 className="text-2xl font-bold text-center mb-10 flex items-center justify-center gap-3">
            <Database className="w-6 h-6 text-[var(--neon-green)]" aria-hidden="true" />
            Tools & Technologies I Work With Daily
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Redis",
              "AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions",
              "Prisma", "tRPC", "Tailwind CSS", "Framer Motion", "Three.js",
              "OpenAI API", "LangChain", "Pinecone", "Vercel", "Linear",
              "Figma", "Notion", "Slack", "Google Analytics", "Mixpanel"
            ].map((tool, index) => (
              <motion.span
                key={tool}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.02 }}
                className="px-4 py-2 text-sm font-medium rounded-full transition-all hover:scale-105 cursor-default"
                style={{ 
                  background: index % 2 === 0 ? 'var(--neon-green)15' : 'var(--gold)15',
                  color: index % 2 === 0 ? 'var(--neon-green)' : 'var(--gold)',
                  border: `1px solid ${index % 2 === 0 ? 'var(--neon-green)40' : 'var(--gold)40'}`
                }}
              >
                {tool}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}