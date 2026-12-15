'use client';

import { motion } from 'framer-motion';
import { 
  Link2, 
  GitBranch, 
  Send, 
  Mail,
  Sparkles,
  Heart,
  Code
} from 'lucide-react';
import Link from 'next/link';
import { BackgroundEffects } from './BackgroundEffects';

export function Footer() {
  return (
    <footer className="relative py-16 px-6 border-t" style={{ borderColor: 'var(--border-color)' }}>
      <BackgroundEffects />
      <div className="container-max mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          {/* Social Links */}
          <div className="flex items-center justify-center gap-6 mb-8">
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
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap items-center justify-center gap-6 mb-8" aria-label="Footer navigation">
            <Link href="#about" className="text-sm text-[var(--text-secondary)] hover:text-[var(--neon-green)] transition-colors">About</Link>
            <Link href="#experience" className="text-sm text-[var(--text-secondary)] hover:text-[var(--neon-green)] transition-colors">Experience</Link>
            <Link href="#thought-leadership" className="text-sm text-[var(--text-secondary)] hover:text-[var(--neon-green)] transition-colors">Writing</Link>
            <Link href="#egas" className="text-sm text-[var(--text-secondary)] hover:text-[var(--neon-green)] transition-colors">eGAS</Link>
            <Link href="#jentl" className="text-sm text-[var(--text-secondary)] hover:text-[var(--neon-green)] transition-colors">Jentl</Link>
            <Link href="#skills" className="text-sm text-[var(--text-secondary)] hover:text-[var(--neon-green)] transition-colors">Skills</Link>
            <Link href="#contact" className="text-sm text-[var(--text-secondary)] hover:text-[var(--neon-green)] transition-colors">Contact</Link>
          </nav>

          {/* Copyright & Credits */}
          <div className="space-y-2 text-sm text-[var(--text-muted)]">
            <p>
              © 2025 Yamunan Lakshminarasimhan. Built with{' '}
              <Code className="w-4 h-4 inline align-middle mx-1 text-[var(--neon-green)]" aria-hidden="true" />
              {' '}Next.js, Three.js, Framer Motion &{' '}
              <Heart className="w-4 h-4 inline align-middle mx-1 text-[var(--gold)]" aria-hidden="true" />
            </p>
            <p className="text-xs">
              Background powered by Mandelbrot fractals, particle systems & grid geometries — because code should be beautiful.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}