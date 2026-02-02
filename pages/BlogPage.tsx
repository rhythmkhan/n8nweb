import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Newspaper, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import BlurText from '../components/BlurText';
import { blogPosts } from '../data/blogPosts';

const BlogPage: React.FC = () => {
  const featured = blogPosts.slice(0, 3);
  const topics = Array.from(
    new Set(blogPosts.flatMap((post) => post.tags))
  ).slice(0, 10);

  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-32 md:pb-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 right-0 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.18),transparent_70%)]" />
          <div className="absolute -bottom-32 left-6 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,77,109,0.18),transparent_70%)]" />
        </div>
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-center">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">Blog</span>
            <BlurText
              text="Stories, strategies, and insights for people teams."
              className="text-[36px] sm:text-[48px] lg:text-[60px] font-extrabold text-text-primary leading-[1.05]"
            />
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
              Learn how modern teams build better employee experiences, automate operations, and scale
              with confidence.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="px-6 py-3 rounded-full bg-accent-violet text-white font-semibold text-sm sm:text-base hover:shadow-glow transition-all">
                Browse articles
              </button>
              <button className="px-6 py-3 rounded-full border border-border text-text-primary font-semibold text-sm sm:text-base hover:bg-gray-50 transition-colors">
                Subscribe
              </button>
            </div>
          </div>

          <motion.div
            className="bg-white rounded-[32px] border border-border shadow-soft p-6 md:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-text-secondary font-semibold">
              Featured series
              <Newspaper size={16} className="text-accent-violet" />
            </div>
            <div className="mt-6 space-y-4">
              {featured.map((post) => (
                <Link
                  key={post.path}
                  to={post.path}
                  className="block rounded-2xl border border-gray-100 bg-[#F9F9F9] px-4 py-4 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-center gap-2 text-xs text-text-secondary uppercase tracking-wide">
                    <Tag size={14} />
                    {post.tags.join(' • ')}
                  </div>
                  <h3 className="mt-2 text-sm font-semibold text-text-primary">{post.heroTitle}</h3>
                  <div className="mt-2 flex items-center gap-2 text-xs text-text-secondary">
                    <Clock size={14} />
                    5-7 min read
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-12 md:py-14">
        <div className="mx-auto max-w-6xl">
          <BlurText
            text="Browse by topic"
            className="text-[28px] sm:text-[38px] font-extrabold text-text-primary"
          />
          <div className="mt-8 flex flex-wrap gap-3">
            {topics.map((topic) => (
              <span key={topic} className="px-4 py-2 rounded-full bg-white border border-border text-sm font-semibold text-text-primary hover:bg-gray-50 transition-colors">
                {topic}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-12 md:pb-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center justify-between">
            <BlurText
              text="Latest articles"
              className="text-[28px] sm:text-[36px] font-extrabold text-text-primary"
            />
            <span className="text-sm text-text-secondary">{blogPosts.length} posts</span>
          </div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {blogPosts.map((post) => (
              <Link
                key={post.path}
                to={post.path}
                className="rounded-2xl border border-border bg-white p-5 hover:shadow-soft transition-shadow"
              >
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-text-secondary font-semibold">
                  <Tag size={14} />
                  {post.tags.join(' • ')}
                </div>
                <h3 className="mt-2 text-lg font-bold text-text-primary leading-tight">{post.heroTitle}</h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed line-clamp-3">{post.heroSubtitle}</p>
                <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-accent-violet">
                  Read more <ArrowRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-10 md:pb-12">
        <div className="mx-auto max-w-6xl bg-gradient-to-r from-accent-violet to-[#8B6EFF] rounded-[36px] px-8 py-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Demo</div>
            <h3 className="text-2xl md:text-3xl font-bold">See the workflows behind the stories.</h3>
            <p className="text-sm md:text-base text-white/80 max-w-xl">
              Get a live tour of the automation and analytics powering high-performing teams.
            </p>
          </div>
          <Link
            to="/book-demo"
            className="px-6 py-3 rounded-full bg-white text-text-primary font-semibold text-sm md:text-base hover:shadow-lg transition-all"
          >
            Book a demo
          </Link>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20 md:pb-24">
        <div className="mx-auto max-w-6xl bg-[#F9F9F9] rounded-[36px] border border-border px-8 py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <h3 className="text-2xl md:text-3xl font-bold text-text-primary">Get the people ops newsletter.</h3>
            <p className="text-sm md:text-base text-text-secondary max-w-xl">
              Monthly insights on automation, culture, and scaling teams. No spam, just strategy.
            </p>
          </div>
          <button className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary hover:text-accent-violet transition-colors">
            Subscribe now
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
