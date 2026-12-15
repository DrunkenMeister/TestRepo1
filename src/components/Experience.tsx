'use client';

import { motion } from 'framer-motion';
import { 
  Building2, 
  TrendingUp, 
  Zap, 
  Shield, 
  Users,
  Award,
  Code,
  Globe,
  Building
} from 'lucide-react';
import { BackgroundEffects } from './BackgroundEffects';

const experienceData = [
  {
    role: "Chief Technology Officer",
    company: "eGAS Technologies Private Limited",
    location: "Bengaluru, Karnataka, India",
    period: "Dec 2024 – Present",
    description: "Leading technology strategy for a startup empowering SMBs with Smart eCommerce Solutions. Building multi-marketplace integration platform (Amazon, Flipkart, Shopify, Webstores) with catalog management, order tracking, inventory optimization, SKU costing analysis, low-stock alerts, and actionable insights.",
    achievements: [
      "Architected AI agent infrastructure for automated eCommerce operations",
      "Building multi-tenant SaaS platform for marketplace sellers",
      "Integrating Generative AI for product content generation",
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "AWS", "AI/ML", "Docker", "Kubernetes"],
    color: "var(--neon-green)",
    icon: Code,
  },
  {
    role: "Branding Consultant (Freelance)",
    company: "Independent",
    location: "India",
    period: "Nov 2019 – Present",
    description: "Strategic brand consulting for startups and established businesses across FMCG, Tech, and Consumer Goods. Specializing in brand identity, market positioning, and digital marketing strategy.",
    achievements: [
      "Advised 15+ brands on positioning and go-to-market strategy",
      "Developed brand frameworks adopted by growth-stage companies",
    ],
    tech: ["Brand Strategy", "Market Research", "Digital Marketing", "Consumer Psychology"],
    color: "var(--gold)",
    icon: Zap,
  },
  {
    role: "Head of Global Operations / Business Head",
    company: "TMT Sales and Marketing Pvt Ltd",
    location: "Chennai, Tamil Nadu, India",
    period: "Jan 2020 – Aug 2025",
    description: "Founded and grew \"Jentl\" into a leading brand in the organic home and personal care industry, achieving a paradigm shift in converting traditional chemical-based product users into organic product users. Led cross-functional teams, managed P&L, and drove 200% market share growth.",
    achievements: [
      "200% market share growth in organic personal care segment",
      "Trademark registration & compliance with international metrology standards",
      "30% reduction in product defects via QA protocols",
      "Established sustainable supply chain with ethical raw material sourcing",
      "Featured in Poosh, xoNecole, AJC, Glamour, InStyle",
      "Led cross-functional team of 20+ across operations, marketing, R&D",
    ],
    tech: ["P&L Management", "Brand Building", "Supply Chain", "Regulatory Compliance", "Team Leadership"],
    color: "var(--neon-green)",
    icon: Building,
  },
  {
    role: "Head of Business Development",
    company: "Sujatha Bio Tech",
    location: "India",
    period: "Nov 2017 – Oct 2019",
    description: "Spearheaded business development for bio-technology products. Identified new market opportunities, built distributor networks, and drove revenue growth in the agricultural biotech space.",
    achievements: [
      "Expanded distribution network across 5 states",
      "Secured key institutional partnerships",
      "Launched 3 new product lines",
    ],
    tech: ["Business Development", "Channel Sales", "Market Expansion", "Partnership Management"],
    color: "var(--gold)",
    icon: TrendingUp,
  },
  {
    role: "Business Development Manager",
    company: "Sujatha Bio Tech",
    location: "India",
    period: "Feb 2015 – Oct 2017",
    description: "Managed key accounts and developed new business opportunities in the agricultural biotechnology sector. Built relationships with distributors, dealers, and institutional clients.",
    achievements: [
      "Consistently exceeded quarterly targets by 15-20%",
      "Developed 50+ new dealer relationships",
      "Managed portfolio worth ₹2Cr+ annually",
    ],
    tech: ["Key Account Management", "B2B Sales", "Territory Management", "Negotiation"],
    color: "var(--neon-green)",
    icon: Users,
  },
];

export function Experience() {
  return (
    <section id="experience" className="section-padding relative">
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
            Professional Journey
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            <span className="text-gradient-gold">11+ Years</span> of Building Brands, Businesses & Technology
          </h2>
          <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed">
            From scaling organic brands to 200% market share growth, to architecting AI-powered eCommerce infrastructure for SMBs. 
            Every role has been about identifying opportunities and executing with precision.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5" style={{ background: 'linear-gradient(to bottom, var(--neon-green), var(--gold), var(--neon-green))' }} />
          
          {experienceData.map((exp, index) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative pl-20 mb-16 last:mb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-[-22px] top-4 w-4 h-4 rounded-full border-4 flex-shrink-0" 
                style={{ borderColor: exp.color, background: 'var(--bg-primary)', boxShadow: `0 0 20px ${exp.color}60` }} />
              
              {/* Pulse ring */}
              <motion.div
                className="absolute left-[-28px] top-[-2px] w-16 h-16 rounded-full border"
                style={{ borderColor: exp.color }}
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
              />
              
              <div className="glass-card p-6 md:p-8 glow-border group">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" 
                        style={{ background: `linear-gradient(135deg, ${exp.color}20, ${exp.color}40)`, border: `1px solid ${exp.color}40` }}>
                        <exp.icon className="w-5 h-5" style={{ color: exp.color }} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{exp.role}</h3>
                        <p className="text-[var(--text-muted)] text-sm">{exp.period}</p>
                      </div>
                    </div>
                    <p className="text-[var(--text-secondary)] text-sm ml-13">{exp.company} • {exp.location}</p>
                  </div>
                </div>
                
                <p className="text-[var(--text-secondary)] leading-relaxed mb-6">{exp.description}</p>
                
                {/* Achievements */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-[var(--neon-green)] uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Award className="w-4 h-4" aria-hidden="true" />
                    Key Achievements
                  </h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.15 + i * 0.05 }}
                        className="flex items-start gap-3 text-[var(--text-secondary)] text-sm leading-relaxed"
                      >
                        <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: exp.color }} />
                        <span>{achievement}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
                
                {/* Tech Stack */}
                <div className="pt-4 border-t border-[var(--border-color)]">
                  <h4 className="text-sm font-semibold text-[var(--gold)] uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Code className="w-4 h-4" aria-hidden="true" />
                    Tech & Skills
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.15 + i * 0.03 }}
                        className="px-3 py-1 text-xs font-medium rounded-full transition-all hover:scale-105"
                        style={{ background: `${exp.color}20`, color: exp.color, border: `1px solid ${exp.color}40` }}
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}