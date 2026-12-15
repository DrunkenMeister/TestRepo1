'use client';

import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Award, 
  Shield, 
  Leaf,
  Sparkles,
  Star,
  Globe,
  Users,
  Target,
  CheckCircle
} from 'lucide-react';
import { BackgroundEffects } from './BackgroundEffects';

const metrics = [
  { value: "200%", label: "Market Share Growth", icon: TrendingUp, color: "var(--gold)" },
  { value: "30%", label: "Defect Reduction", icon: Shield, color: "var(--neon-green)" },
  { value: "5", label: "States Distribution", icon: Globe, color: "var(--gold)" },
  { value: "20+", label: "Cross-Functional Team", icon: Users, color: "var(--neon-green)" },
  { value: "100%", label: "Organic & Sustainable", icon: Leaf, color: "var(--neon-green)" },
  { value: "5+", label: "Major Press Features", icon: Star, color: "var(--gold)" },
];

const achievements = [
  { icon: CheckCircle, title: "Brand Creation from Zero", desc: "Founded and grew 'Jentl' into a leading organic home & personal care brand", color: "var(--neon-green)" },
  { icon: CheckCircle, title: "Paradigm Shift in Consumer Behavior", desc: "Converted traditional chemical-based product users to organic alternatives", color: "var(--gold)" },
  { icon: CheckCircle, title: "Trademark & Regulatory Compliance", desc: "Managed full trademark registration process and international metrology standards", color: "var(--neon-green)" },
  { icon: CheckCircle, title: "Quality Excellence", desc: "Implemented QA protocols achieving 30% reduction in product defects", color: "var(--gold)" },
  { icon: CheckCircle, title: "Sustainable Supply Chain", desc: "Established ethical raw material sourcing with certified organic suppliers", color: "var(--neon-green)" },
  { icon: CheckCircle, title: "Media Recognition", desc: "Featured in Poosh, xoNecole, AJC, Glamour, InStyle, Sheen Magazine", color: "var(--gold)" },
  { icon: CheckCircle, title: "Celebrity Endorsement", desc: "Products loved by Kourtney Kardashian and the entire Poosh team", color: "var(--neon-green)" },
  { icon: CheckCircle, title: "Retail Partnerships", desc: "Launched at Poosh Shop 2.0 and Showfields retail locations", color: "var(--gold)" },
];

const pressFeatures = [
  { outlet: "Poosh", badge: "Kourtney Kardashian's Platform", quote: "The Body Butter Our Whole Team Is Obsessed With", type: "feature" },
  { outlet: "xoNecole", badge: "15 Black-Owned Skincare Brands", quote: "JENTL puts quality ingredients and self-care above all else", type: "list" },
  { outlet: "AJC", badge: "Atlanta Black Entrepreneurs", quote: "Black entrepreneurs launching and growing beauty brands in Atlanta", type: "feature" },
  { outlet: "Sheen Magazine", badge: "Black Business Month Feature", quote: "Two Atlanta Businesses to Know During Black Business Month", type: "feature" },
  { outlet: "Glamour & InStyle", badge: "Industry Insider Recognition", quote: "Industry insiders trust Jentl from Glamour and InStyle", type: "mention" },
];

export function JentlCaseStudy() {
  return (
    <section id="jentl" className="section-padding relative">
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
          <span className="text-xs font-mono text-[var(--gold)] tracking-widest uppercase mb-4 inline-block">
            Case Study
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            <span className="text-gradient-gold">Jentl</span>: From Zero to Market Leader in Organic Personal Care
          </h2>
          <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed">
            As Head of Global Operations at TMT Sales & Marketing, I founded and scaled Jentl — achieving 200% market share growth, 
            securing celebrity endorsements, and establishing a sustainable brand that redefined the organic personal care category.
          </p>
        </motion.div>

        {/* Key Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-20"
        >
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="glass-card p-6 text-center glow-border group"
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all group-hover:scale-110" style={{ background: `linear-gradient(135deg, ${metric.color}20, ${metric.color}40)`, border: `1px solid ${metric.color}40` }}>
                <metric.icon className="w-7 h-7" style={{ color: metric.color }} aria-hidden="true" />
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-1" style={{ color: metric.color }}>{metric.value}</div>
              <div className="text-sm text-[var(--text-muted)] uppercase tracking-wide">{metric.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Story & Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="glass-card p-8 glow-border"
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-[var(--gold)]" aria-hidden="true" />
              The Journey
            </h3>
            <div className="space-y-6 text-[var(--text-secondary)] leading-relaxed">
              <p>
                In 2019, I identified a white space in the Indian personal care market: consumers were becoming aware of harmful chemicals 
                in traditional products but lacked accessible, trustworthy organic alternatives that felt premium.
              </p>
              <p>
                Jentl was born from this insight — not just as a product line, but as a philosophy. "Relativity, inclusion, and representation 
                provide the groundwork for all that is JENTL." Every jar hand-whipped in small batches, 100% organic ingredients, 
                glass packaging for sustainability, zero preservatives or fillers.
              </p>
              <p>
                The challenge wasn't just product development — it was category creation. We had to educate consumers, build trust, 
                navigate complex regulatory landscapes, and create a supply chain that maintained uncompromising quality at scale.
              </p>
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass-card p-8 glow-border"
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Award className="w-6 h-6 text-[var(--neon-green)]" aria-hidden="true" />
              Key Achievements
            </h3>
            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="flex items-start gap-4 p-4 rounded-xl transition-all hover:bg-[var(--bg-tertiary)]"
                >
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${achievement.color}20`, border: `1px solid ${achievement.color}40` }}>
                    <achievement.icon className="w-5 h-5" style={{ color: achievement.color }} aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">{achievement.title}</h4>
                    <p className="text-[var(--text-secondary)] text-sm">{achievement.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Press Coverage */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold text-center mb-10 flex items-center justify-center gap-3">
            <Globe className="w-6 h-6 text-[var(--gold)]" aria-hidden="true" />
            Press & Media Recognition
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {pressFeatures.map((press, index) => (
              <motion.div
                key={press.outlet}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 glow-border group text-center"
              >
                <div className="text-2xl font-bold mb-1 text-[var(--gold)]">{press.outlet}</div>
                <div className="text-xs text-[var(--text-muted)] uppercase tracking-wide mb-3">{press.badge}</div>
                <p className="text-[var(--text-secondary)] text-sm italic">"{press.quote}"</p>
                <div className="mt-4 pt-4 border-t border-[var(--border-color)]">
                  <span className="px-2 py-1 text-xs font-medium rounded" style={{ 
                    background: press.type === 'feature' ? 'var(--gold)20' : press.type === 'list' ? 'var(--neon-green)20' : 'var(--bg-tertiary)',
                    color: press.type === 'feature' ? 'var(--gold)' : press.type === 'list' ? 'var(--neon-green)' : 'var(--text-muted)',
                    border: `1px solid ${press.type === 'feature' ? 'var(--gold)40' : press.type === 'list' ? 'var(--neon-green)40' : 'var(--border-color)'}`
                  }}>
                    {press.type.charAt(0).toUpperCase() + press.type.slice(1)}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Product Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="glass-card p-8 md:p-12 glow-border relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--gold)]/5 via-transparent to-[var(--neon-green)]/5" />
          <div className="relative text-center max-w-3xl mx-auto">
            <Leaf className="w-12 h-12 text-[var(--gold)] mx-auto mb-6" aria-hidden="true" />
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              The <span className="text-gradient-gold">Jentl Philosophy</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {[
                { icon: Leaf, title: "100% Honest", desc: "Absolutely no preservatives, fillers, or emulsifiers. Every ingredient listed transparently." },
                { icon: Shield, title: "Grade A Organic", desc: "Only unrefined, raw, Grade A butters and oils — preserving all vitamins and nutrients." },
                { icon: Sparkles, title: "Glass Only", desc: "Sustainable glass packaging encourages up-cycling. Zero plastic in primary packaging." },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'var(--gold)20', border: '1px solid var(--gold)40' }}>
                    <item.icon className="w-5 h-5 text-[var(--gold)]" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[var(--gold)] mb-1">{item.title}</h4>
                    <p className="text-[var(--text-secondary)] text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}