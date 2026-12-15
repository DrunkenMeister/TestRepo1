'use client';

import { motion } from 'framer-motion';
import { 
  Mail, 
  Link2, 
  GitBranch, 
  Send, 
  MapPin,
  Calendar,
  ArrowUpRight,
  Sparkles,
  Brain,
  Lightbulb,
  BookOpen
} from 'lucide-react';
import { BackgroundEffects } from './BackgroundEffects';

export function Contact() {
  return (
    <section id="contact" className="section-padding relative">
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
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Let's Build <span className="text-gradient-neon">Something</span> <span className="text-gradient-gold">Remarkable</span>
          </h2>
          <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed">
            Whether you're an investor looking at the eCommerce infrastructure space, a top-tier engineer wanting to build AI agents, 
            a brand seeking strategic guidance, or a conference organizer — I'd love to hear from you.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {[
            {
              icon: Mail,
              title: "Email",
              value: "yamunan@egastech.in",
              desc: "Primary contact for all inquiries",
              href: "mailto:yamunan@egastech.in",
              color: "var(--gold)",
            },
            {
              icon: Link2,
              title: "LinkedIn",
              value: "linkedin.com/in/yamunan",
              desc: "Professional network & insights",
              href: "https://linkedin.com/in/yamunan",
              color: "var(--neon-green)",
            },
            {
              icon: GitBranch,
              title: "GitHub",
              value: "github.com/yamunan",
              desc: "Code & open source projects",
              href: "https://github.com/yamunan",
              color: "var(--neon-green)",
            },
            {
              icon: MapPin,
              title: "Location",
              value: "Chennai / Bengaluru, India",
              desc: "Available for remote & on-site",
              href: "#",
              color: "var(--gold)",
            },
          ].map((contact, index) => (
            <motion.a
              key={contact.title}
              href={contact.href}
              target={contact.href.startsWith('http') ? '_blank' : undefined}
              rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 glow-border group text-center"
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all group-hover:scale-110" style={{ background: `linear-gradient(135deg, ${contact.color}20, ${contact.color}40)`, border: `1px solid ${contact.color}40` }}>
                <contact.icon className="w-7 h-7" style={{ color: contact.color }} aria-hidden="true" />
              </div>
              <h3 className="font-bold mb-1">{contact.title}</h3>
              <p className="text-sm font-mono mb-2" style={{ color: contact.color }}>{contact.value}</p>
              <p className="text-[var(--text-muted)] text-xs">{contact.desc}</p>
            </motion.a>
          ))}
        </motion.div>

        {/* Contact Form / CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
        >
          {/* What I'm Looking For */}
          <div className="glass-card p-8 glow-border">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-[var(--gold)]" aria-hidden="true" />
              Currently Open To
            </h3>
            <div className="space-y-4">
              {[
                { icon: ArrowUpRight, title: "Investment Conversations", desc: "Series A for eGAS Technologies — AI-powered eCommerce infrastructure for SMBs", color: "var(--gold)" },
                { icon: Brain, title: "Top Engineering Talent", desc: "Senior Backend (AWS), AI/ML Engineers, Full Stack — Bengaluru based", color: "var(--neon-green)" },
                { icon: Lightbulb, title: "Strategic Advisory", desc: "Brand strategy, go-to-market, eCommerce scaling for founders & leadership teams", color: "var(--gold)" },
                { icon: Calendar, title: "Speaking Engagements", desc: "Conferences, podcasts, webinars on AI, branding, eCommerce, entrepreneurship", color: "var(--neon-green)" },
                { icon: BookOpen, title: "Content Collaboration", desc: "Guest posts, interviews, joint research on marketing, AI, business strategy", color: "var(--gold)" },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="flex items-start gap-4 p-4 rounded-xl transition-all hover:bg-[var(--bg-tertiary)]"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${item.color}20`, border: `1px solid ${item.color}40` }}>
                    <item.icon className="w-5 h-5" style={{ color: item.color }} aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">{item.title}</h4>
                    <p className="text-[var(--text-secondary)] text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Quick Connect Form */}
          <div className="glass-card p-8 glow-border">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Send className="w-6 h-6 text-[var(--neon-green)]" aria-hidden="true" />
              Send a Quick Message
            </h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-xl text-white placeholder-[var(--text-muted)] transition-all focus:outline-none focus:ring-2 focus:ring-[var(--neon-green)]"
                    style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-xl text-white placeholder-[var(--text-muted)] transition-all focus:outline-none focus:ring-2 focus:ring-[var(--neon-green)]"
                    style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">Subject</label>
                <select
                  id="subject"
                  className="w-full px-4 py-3 rounded-xl text-white transition-all focus:outline-none focus:ring-2 focus:ring-[var(--neon-green)]"
                  style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
                  required
                >
                  <option value="" disabled>Select a topic</option>
                  <option value="investment">Investment / Funding</option>
                  <option value="hiring">Hiring / Talent</option>
                  <option value="advisory">Strategic Advisory</option>
                  <option value="speaking">Speaking Engagement</option>
                  <option value="content">Content Collaboration</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl text-white placeholder-[var(--text-muted)] transition-all focus:outline-none focus:ring-2 focus:ring-[var(--neon-green)] resize-none"
                  style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
                  placeholder="Tell me about your project, opportunity, or question..."
                  required
                />
              </div>
              <button
                type="submit"
                className="btn-primary w-full py-4 text-lg"
              >
                <span>Send Message</span>
                <ArrowUpRight className="w-5 h-5 ml-2" aria-hidden="true" />
              </button>
            </form>
          </div>
        </motion.div>

        {/* Blog Link */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-16"
        >
          <a 
            href="https://dddyolo.wordpress.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-medium transition-all group"
            style={{ background: 'linear-gradient(135deg, var(--bg-tertiary), var(--bg-secondary))', border: '1px solid var(--border-color)' }}
          >
            <Sparkles className="w-5 h-5 text-[var(--neon-green)] group-hover:scale-110 transition-transform" aria-hidden="true" />
            <span>Read My Latest Thinking on <span className="text-gradient-gold">Dante's Digital Discorsi</span></span>
            <ArrowUpRight className="w-5 h-5 text-[var(--gold)] group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}