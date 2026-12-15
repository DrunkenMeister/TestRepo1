'use client';

import { motion } from 'framer-motion';
import { 
  FileText, 
  MessageSquare, 
  Share2, 
  Eye,
  Calendar,
  Tag,
  ArrowUpRight,
  Brain,
  Sparkles
} from 'lucide-react';
import { BackgroundEffects } from './BackgroundEffects';

const blogPosts = [
  {
    title: "What Is a Personal Brand?",
    category: "Guides",
    date: "Feb 8, 2025",
    excerpt: "A personal brand is the unique combination of skills, experiences, and values that make you who you are. It's how you present yourself to the world, both online and offline, and how others perceive you.",
    link: "https://dddyolo.wordpress.com/2025/02/08/what-is-a-personal-brand/",
    type: "blog",
  },
  {
    title: "How do you find competitor website traffic?",
    category: "Knowledge",
    date: "Feb 6, 2025",
    excerpt: "Understanding your competitors' website traffic can provide valuable insights into their online strategies. While there are plenty of standard tools available, here are some unique ways to check competitor website traffic using public data from Google Ads.",
    link: "https://dddyolo.wordpress.com/2025/02/06/how-do-you-find-competitor-website-traffic/",
    type: "blog",
  },
  {
    title: "How to Do A/B Testing: A Guide to Optimizing Your Campaigns",
    category: "Guides",
    date: "Feb 4, 2025",
    excerpt: "A/B testing, also known as split testing, is a powerful method for optimizing your marketing campaigns and improving performance. By comparing two versions of a variable, you can identify what resonates best with your audience.",
    link: "https://dddyolo.wordpress.com/2025/02/04/how-to-do-a-b-testing-a-guide-to-optimizing-your-campaigns/",
    type: "blog",
  },
  {
    title: "The Psychology of Clickbait's",
    category: "Knowledge",
    date: "Feb 1, 2025",
    excerpt: "Clickbait is a powerful tool used to drive clicks and engagement, but its effectiveness is rooted in fascinating psychological principles. Here's a look at the psychology behind clickbait and why it captures our attention.",
    link: "https://dddyolo.wordpress.com/2025/02/01/the-psychology-of-clickbaits/",
    type: "blog",
  },
  {
    title: "Click to Buy – The science behind it!",
    category: "Guides",
    date: "Jan 30, 2025",
    excerpt: "Social shopping has transformed the way we shop online, blending social media with eCommerce. But what drives our compulsive desire to click and buy? Let's explore the science behind social shopping.",
    link: "https://dddyolo.wordpress.com/2025/01/30/click-to-buy-the-science-behind-it/",
    type: "blog",
  },
  {
    title: "Making the perfect Media Kit",
    category: "Guides",
    date: "Jan 28, 2025",
    excerpt: "A media kit is a powerful tool that showcases your brand or organization to potential partners, journalists, and influencers. Here's how to create a media kit that stands out and makes a lasting impression.",
    link: "https://dddyolo.wordpress.com/2025/01/28/making-the-perfect-media-kit/",
    type: "blog",
  },
  {
    title: "Writing the perfect Executive Summary",
    category: "Guides",
    date: "Jan 24, 2025",
    excerpt: "An executive summary is your opportunity to capture the attention of busy executives and convey the essence of your report or proposal in a compelling way. Here's how to craft one that stands out.",
    link: "https://dddyolo.wordpress.com/2025/01/24/writing-the-perfect-executive-summary/",
    type: "blog",
  },
  {
    title: "eCommerce Customer Journey Mapping",
    category: "Knowledge",
    date: "Jan 22, 2025",
    excerpt: "Mapping the customer journey is essential for creating a seamless and engaging eCommerce experience. By understanding the various touchpoints and interactions your customers have with your brand, you can optimize their path to purchase.",
    link: "https://dddyolo.wordpress.com/2025/01/22/ecommerce-customer-journey-mapping-understanding-your-customers-path-to-purchase/",
    type: "blog",
  },
];

const linkedinPosts = [
  {
    title: "I'm Hiring!!! Senior Backend Developer & AI Agent Interns",
    date: "Sep 9, 2025",
    engagement: "376 followers • 349 connections",
    excerpt: "Hiring Senior Backend Developer (AWS Certified) and AI Agent Developer Interns (Image Generation + Full Stack) at eGAS Technologies. Based in Bengaluru.",
    type: "hiring",
  },
  {
    title: "AI Agent Developer Intern (Image Generation + Full Stack)",
    date: "Aug 23, 2025",
    engagement: "Building at the intersection of AI/ML, image generation & full stack",
    excerpt: "Looking for an AI Agent Developer Intern to work at the intersection of AI + Full Stack: Build & integrate image generation models, develop agent workflows, deploy to production.",
    type: "hiring",
  },
  {
    title: "How Small Businesses can leverage AI to their benefit",
    date: "Jan 10, 2025",
    engagement: "High engagement • Thought leadership",
    excerpt: "Artificial Intelligence is transforming the way businesses approach marketing. Here's how small businesses can leverage AI to enhance marketing efforts and drive growth through personalization.",
    type: "insight",
  },
  {
    title: "What Is a Personal Brand? — Dante's Digital Discorsi",
    date: "Feb 8, 2025",
    engagement: "Shared with network • Professional branding",
    excerpt: "A personal brand is the unique combination of skills, experiences, and values that make you who you are. It's how you present yourself to the world, both online and offline.",
    type: "insight",
  },
  {
    title: "How to Do A/B Testing: A Guide to Optimizing Your Campaigns",
    date: "Feb 4, 2025",
    engagement: "Marketing optimization • Data-driven",
    excerpt: "A/B testing is a powerful method for optimizing your marketing campaigns. Here's a step-by-step guide to effectively conduct A/B testing and identify what resonates best.",
    type: "insight",
  },
];

export function ThoughtLeadership() {
  return (
    <section id="thought-leadership" className="section-padding relative">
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
            Thought Leadership
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Sharing Knowledge on <span className="text-gradient-neon">Brand</span>, <span className="text-gradient-gold">Marketing</span> & <span className="text-gradient-neon">AI</span>
          </h2>
          <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed">
            50+ articles published on Dante's Digital Discorsi covering branding, marketing strategy, AI applications, 
            and business growth. Regular LinkedIn insights on eCommerce, AI agents, and startup scaling.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-12">
          <TabButton id="blog" label="Blog Articles" count={blogPosts.length} icon={FileText} />
          <TabButton id="linkedin" label="LinkedIn Posts" count={linkedinPosts.length} icon={MessageSquare} />
        </div>

        {/* Blog Posts */}
        <motion.div
          id="blog-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass-card p-6 glow-border group overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-1 text-xs font-medium rounded" style={{ background: 'var(--neon-green)20', color: 'var(--neon-green)', border: '1px solid var(--neon-green)40' }}>
                  {post.category}
                </span>
                <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  {post.date}
                </span>
              </div>
              <h3 className="text-lg font-bold mb-3 line-clamp-2 group-hover:text-[var(--neon-green)] transition-colors">{post.title}</h3>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
              <a 
                href={post.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--neon-green)] hover:gap-3 transition-all"
              >
                Read Article
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.article>
          ))}
        </motion.div>

        {/* LinkedIn Posts */}
        <motion.div
          id="linkedin-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0, y: 20 }}
          className="hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {linkedinPosts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass-card p-6 glow-border group"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-1 text-xs font-medium rounded" 
                  style={{ 
                    background: post.type === 'hiring' ? 'var(--gold)20' : 'var(--neon-green)20',
                    color: post.type === 'hiring' ? 'var(--gold)' : 'var(--neon-green)',
                    border: `1px solid ${post.type === 'hiring' ? 'var(--gold)40' : 'var(--neon-green)40'}`
                  }}
                >
                  {post.type === 'hiring' ? 'Hiring' : 'Insight'}
                </span>
                <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  {post.date}
                </span>
              </div>
              <h3 className="text-lg font-bold mb-3 line-clamp-2 group-hover:text-[var(--gold)] transition-colors">{post.title}</h3>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-3 line-clamp-3">{post.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-[var(--text-muted)]">
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3" aria-hidden="true" />
                  {post.engagement}
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a 
            href="https://dddyolo.wordpress.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            View All Articles on Dante's Digital Discorsi
            <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function TabButton({ id, label, count, icon: Icon }: { id: string; label: string; count: number; icon: React.ComponentType<{ className?: string }> }) {
  return (
    <button
      onClick={() => switchTab(id)}
      className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
        activeTab === id
          ? 'bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-green-dim)] text-[var(--bg-primary)] shadow-[0_0_30px_rgba(0,255,136,0.4)]'
          : 'glass-card text-[var(--text-secondary)] hover:border-[var(--neon-green)] hover:text-white'
      }`}
    >
      <Icon className="w-4 h-4" aria-hidden="true" />
      {label}
      <span className="px-2 py-0.5 text-xs rounded-full" 
        style={{ background: activeTab === id ? 'rgba(0,0,0,0.2)' : 'var(--bg-tertiary)', color: activeTab === id ? 'var(--bg-primary)' : 'var(--text-muted)' }}
      >
        {count}
      </span>
    </button>
  );
}

let activeTab = 'blog';

function switchTab(tab: string) {
  activeTab = tab;
  const blogContent = document.getElementById('blog-content');
  const linkedinContent = document.getElementById('linkedin-content');
  
  if (blogContent && linkedinContent) {
    if (tab === 'blog') {
      blogContent.classList.remove('hidden');
      linkedinContent.classList.add('hidden');
      blogContent.classList.add('grid');
      // Trigger re-animation
      blogContent.style.opacity = '0';
      blogContent.style.transform = 'translateY(20px)';
      requestAnimationFrame(() => {
        blogContent.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        blogContent.style.opacity = '1';
        blogContent.style.transform = 'translateY(0)';
      });
    } else {
      linkedinContent.classList.remove('hidden');
      blogContent.classList.add('hidden');
      linkedinContent.classList.add('grid');
      linkedinContent.style.opacity = '0';
      linkedinContent.style.transform = 'translateY(20px)';
      requestAnimationFrame(() => {
        linkedinContent.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        linkedinContent.style.opacity = '1';
        linkedinContent.style.transform = 'translateY(0)';
      });
    }
  }
}