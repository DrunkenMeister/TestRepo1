'use client';

import { motion } from 'framer-motion';
import { 
  ShoppingCart, 
  Database, 
  BarChart3, 
  AlertTriangle,
  Zap,
  Shield,
  Globe,
  Cpu,
  ArrowUpRight,
  Layers
} from 'lucide-react';
import { BackgroundEffects } from './BackgroundEffects';

const features = [
  {
    icon: ShoppingCart,
    title: "Multi-Marketplace Integration",
    desc: "Seamless selling across Amazon, Flipkart, Shopify, and custom webstores from a single dashboard",
    highlight: "Unified catalog management",
  },
  {
    icon: Database,
    title: "Smart Inventory Optimization",
    desc: "Real-time inventory sync across all channels with low-stock alerts and automated reorder suggestions",
    highlight: "Zero overselling guaranteed",
  },
  {
    icon: BarChart3,
    title: "SKU Costing & Profitability",
    desc: "Granular cost analysis per SKU including marketplace fees, shipping, and marketing spend",
    highlight: "Know your true margins",
  },
  {
    icon: AlertTriangle,
    title: "Actionable Business Insights",
    desc: "AI-powered recommendations for pricing, inventory, and growth opportunities",
    highlight: "Data-driven decisions",
  },
  {
    icon: Zap,
    title: "AI Agent Automation",
    desc: "Generative AI agents for product content creation, listing optimization, and customer support",
    highlight: "Next-gen eCommerce AI",
  },
  {
    icon: Shield,
    title: "Enterprise-Grade Security",
    desc: "SOC 2 compliant infrastructure with end-to-end encryption and role-based access control",
    highlight: "Bank-level protection",
  },
];

const techStack = [
  { category: "Frontend", items: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion"] },
  { category: "Backend", items: ["Node.js", "PostgreSQL", "Redis", "Prisma ORM", "tRPC"] },
  { category: "Infrastructure", items: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions"] },
  { category: "AI/ML", items: ["OpenAI API", "LangChain", "Vector DB", "Custom Agents", "RAG Pipeline"] },
  { category: "Integrations", items: ["Amazon SP-API", "Flipkart API", "Shopify API", "Webhooks", "GraphQL"] },
];

export function EGASPlatform() {
  return (
    <section id="egas" className="section-padding relative">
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
            Current Focus
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Building <span className="text-gradient-neon">eGAS Technologies</span> — The Operating System for SMB eCommerce
          </h2>
          <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed">
            As CTO, I'm architecting a platform that empowers small and medium businesses to compete with enterprise sellers. 
            Multi-marketplace management, AI-powered automation, and actionable intelligence — all in one unified platform.
          </p>
        </motion.div>

        {/* Platform Vision */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-card p-8 md:p-12 mb-20 glow-border relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--neon-green)]/5 via-transparent to-[var(--gold)]/5" />
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-6">
                The <span className="text-gradient-gold">Problem</span>: SMBs Drown in Complexity
              </h3>
              <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed">
                <p>Small businesses manage 5+ sales channels manually — each with different APIs, fee structures, and inventory rules.</p>
                <p>They lack the technical resources to build integrations, the data to optimize pricing, and the time to manage listings across platforms.</p>
                <p>Result: Lost revenue, overselling, stockouts, and inability to scale.</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="px-4 py-2 rounded-full text-sm font-medium" style={{ background: 'var(--neon-green)20', color: 'var(--neon-green)', border: '1px solid var(--neon-green)40' }}>
                  50M+ SMBs in India alone
                </span>
                <span className="px-4 py-2 rounded-full text-sm font-medium" style={{ background: 'var(--gold)20', color: 'var(--gold)', border: '1px solid var(--gold)40' }}>
                  $200B+ GMV opportunity
                </span>
              </div>
            </div>
            <div className="glass-card p-8 glow-border">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Cpu className="w-6 h-6 text-[var(--neon-green)]" aria-hidden="true" />
                The eGAS Solution
              </h3>
              <ul className="space-y-4">
                {[
                  "Unified Dashboard: One login, all marketplaces",
                  "AI Listing Generator: Create optimized listings in seconds",
                  "Smart Inventory: Real-time sync, never oversell",
                  "Profit Intelligence: True margins per SKU, per channel",
                  "Automated Workflows: Repricing, reordering, reporting",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[var(--text-secondary)]">
                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0 text-[var(--neon-green)]" style={{ background: 'var(--neon-green)' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-6 glow-border group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--neon-green)]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all group-hover:scale-110" style={{ background: 'linear-gradient(135deg, var(--neon-green)20, var(--neon-green)40)', border: '1px solid var(--neon-green)40' }}>
                  <feature.icon className="w-7 h-7 text-[var(--neon-green)]" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-[var(--text-secondary)] leading-relaxed mb-4">{feature.desc}</p>
                <div className="flex items-center gap-2 text-sm font-medium text-[var(--neon-green)]">
                  <Zap className="w-4 h-4" aria-hidden="true" />
                  <span>{feature.highlight}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold text-center mb-10 flex items-center justify-center gap-3">
            <Layers className="w-6 h-6 text-[var(--gold)]" aria-hidden="true" />
            Technology Stack
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {techStack.map((stack, index) => (
              <motion.div
                key={stack.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="glass-card p-6 glow-border"
              >
                <h4 className="font-bold text-[var(--gold)] mb-4 flex items-center gap-2">
                  <Database className="w-5 h-5" aria-hidden="true" />
                  {stack.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {stack.items.map((item, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 text-xs font-medium rounded-full"
                      style={{ background: 'var(--bg-tertiary)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center"
        >
          <div className="glass-card p-8 md:p-12 glow-border inline-block max-w-2xl w-full">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Interested in <span className="text-gradient-neon">eGAS</span> for Your Business?
            </h3>
            <p className="text-[var(--text-secondary)] mb-6">
              We're onboarding early partners. Join the waitlist for early access to the platform that's redefining SMB eCommerce operations.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="mailto:it@egastech.in" className="btn-primary px-8 py-3">
                Join Waitlist
                <ArrowUpRight className="w-5 h-5 ml-2" aria-hidden="true" />
              </a>
              <a href="https://egastech.in" target="_blank" rel="noopener noreferrer" className="btn-secondary px-8 py-3">
                Visit eGAS Technologies
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}