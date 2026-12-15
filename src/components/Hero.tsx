'use client';

import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Mail, 
  Sparkles,
  Target,
  Brain,
  Award,
  GitBranch,
  Link2,
  Send,
  GraduationCap,
  Briefcase,
  Lightbulb,
  Globe,
  BookOpen
} from 'lucide-react';

interface HeroProps {
  onScrollToAbout: () => void;
}

export function Hero({ onScrollToAbout }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      <div className="container-max px-6 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-5xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass-card mb-8 glow-border"
          >
            <span className="text-xs font-mono text-[var(--neon-green)] tracking-widest uppercase">
              CTO • eGAS Technologies
            </span>
            <span className="w-px h-4 bg-gradient-to-b from-transparent via-[var(--neon-green)] to-transparent" />
            <span className="text-xs font-mono text-[var(--gold)] tracking-widest uppercase">
              Branding & Business Consultant
            </span>
            <span className="w-px h-4 bg-gradient-to-b from-transparent via-[var(--gold)] to-transparent" />
            <span className="text-xs font-mono text-[var(--text-muted)] tracking-widest uppercase">
              SKEMA Business School
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[1.1]"
          >
            <span className="text-gradient-neon">Yamunan</span>{' '}
            <span className="text-white">Lakshminarasimhan</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl md:text-2xl lg:text-3xl text-[var(--text-secondary)] max-w-3xl mx-auto mb-10 leading-relaxed font-light"
          >
            Building <span className="text-gradient-gold font-medium">AI-powered eCommerce infrastructure</span> for SMBs • 
            Scaling <span className="text-gradient-neon font-medium">organic brands</span> from zero to market leaders • 
            <span className="font-medium">11+ years</span> at the intersection of brand, business & technology
          </motion.p>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-8 md:gap-16 mb-12"
          >
            <div className="text-center group">
              <div className="text-3xl md:text-4xl font-bold text-gradient-neon mb-1">11+</div>
              <div className="text-xs text-[var(--text-muted)] uppercase tracking-wide">Years Experience</div>
            </div>
            <div className="w-px h-12 bg-gradient-to-b from-transparent via-[var(--border-color)] to-transparent" />
            <div className="text-center group">
              <div className="text-3xl md:text-4xl font-bold text-gradient-gold mb-1">200%</div>
              <div className="text-xs text-[var(--text-muted)] uppercase tracking-wide">Market Share Growth (Jentl)</div>
            </div>
            <div className="w-px h-12 bg-gradient-to-b from-transparent via-[var(--border-color)] to-transparent" />
            <div className="text-center group">
              <div className="text-3xl md:text-4xl font-bold text-gradient-neon mb-1">50+</div>
              <div className="text-xs text-[var(--text-muted)] uppercase tracking-wide">Articles Published</div>
            </div>
            <div className="w-px h-12 bg-gradient-to-b from-transparent via-[var(--border-color)] to-transparent" />
            <div className="text-center group">
              <div className="text-3xl md:text-4xl font-bold text-gradient-gold mb-1">3</div>
              <div className="text-xs text-[var(--text-muted)] uppercase tracking-wide">Major Roles</div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <button
              onClick={onScrollToAbout}
              className="btn-primary group relative px-10 py-4 text-lg"
            >
              <span>Explore My Journey</span>
              <ArrowRight className="w-5 h-5 ml-2 inline-block transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
            <button className="btn-secondary px-10 py-4 text-lg">
              View eGAS Platform
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center gap-6"
          >
            <a 
              href="https://linkedin.com/in/yamunan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-card p-3 rounded-xl transition-all hover:border-[var(--neon-green)] hover:shadow-[0_0_20px_rgba(0,255,136,0.3)] group"
              aria-label="LinkedIn"
            >
              <Link2 className="w-5 h-5 text-[var(--text-secondary)] group-hover:text-[var(--neon-green)] transition-colors" />
            </a>
            <a 
              href="https://github.com/yamunan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-card p-3 rounded-xl transition-all hover:border-[var(--neon-green)] hover:shadow-[0_0_20px_rgba(0,255,136,0.3)] group"
              aria-label="GitHub"
            >
              <GitBranch className="w-5 h-5 text-[var(--text-secondary)] group-hover:text-[var(--neon-green)] transition-colors" />
            </a>
            <a 
              href="https://twitter.com/yamunan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-card p-3 rounded-xl transition-all hover:border-[var(--gold)] hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] group"
              aria-label="Twitter"
            >
              <Send className="w-5 h-5 text-[var(--text-secondary)] group-hover:text-[var(--gold)] transition-colors" />
            </a>
            <a 
              href="mailto:yamunan@egastech.in" 
              className="glass-card p-3 rounded-xl transition-all hover:border-[var(--gold)] hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] group"
              aria-label="Email"
            >
              <Mail className="w-5 h-5 text-[var(--text-secondary)] group-hover:text-[var(--gold)] transition-colors" />
            </a>
            <a 
              href="https://dddyolo.wordpress.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-card p-3 rounded-xl transition-all hover:border-[var(--neon-green)] hover:shadow-[0_0_20px_rgba(0,255,136,0.3)] group"
              aria-label="Blog"
            >
              <Sparkles className="w-5 h-5 text-[var(--text-secondary)] group-hover:text-[var(--neon-green)] transition-colors" />
            </a>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float"
          >
            <div className="flex flex-col items-center gap-2 text-[var(--text-muted)]">
              <span className="text-xs uppercase tracking-widest font-mono">Scroll to discover</span>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-px h-8 bg-gradient-to-b from-[var(--neon-green)] to-transparent"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}