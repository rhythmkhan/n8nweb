import React, { useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { blogPosts, BlogPost, blogPostMap } from '../data/blogPosts';
import BlurText from '../components/BlurText';
import { FAQSchema, ArticleSchema, BreadcrumbSchema, SEOMeta, QuickAnswer } from '../components/seo';


interface BlogPostPageProps {
  post?: BlogPost;
}

const BlogPostPage: React.FC<BlogPostPageProps> = ({ post }) => {
  const location = useLocation();
  const normalize = (p: string) => (p === '/' ? p : p.replace(/\/+$/, ''));
  const resolvedPath = normalize(decodeURIComponent(location.pathname));
  const resolvedPost =
    post ||
    blogPostMap[resolvedPath] ||
    blogPostMap[normalize(resolvedPath)];
  const tags = resolvedPost?.tags ?? [];
  const sections = resolvedPost?.sections ?? [];
  const faqs = resolvedPost?.faqs ?? [];

  useEffect(() => {
    if (resolvedPost?.seoTitle) {
      document.title = resolvedPost.seoTitle;
    }
  }, [resolvedPost]);

  const relatedPosts = useMemo(() => {
    if (!resolvedPost?.related) return [];
    return resolvedPost.related
      .map((path) => blogPostMap[path])
      .filter((relatedPost): relatedPost is BlogPost => Boolean(relatedPost))
      .slice(0, 4);
  }, [resolvedPost]);

  if (!resolvedPost) {
    return (
      <div className="px-4 sm:px-6 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-2xl font-bold text-text-primary">Post not found</h1>
          <p className="mt-3 text-text-secondary">This article may have moved. Try the blog page.</p>
          <Link to="/blog" className="mt-6 inline-flex rounded-full bg-accent-violet px-5 py-3 text-white font-semibold">
            Go to blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* SEO Meta Tags */}
      <SEOMeta
        title={resolvedPost.seoTitle}
        description={resolvedPost.metaDescription}
        type="article"
        keywords={resolvedPost.tags.join(', ')}
        url={`https://yourwebsite.com${resolvedPost.path}`}
      />

      {/* Structured Data Schemas */}
      <ArticleSchema
        headline={resolvedPost.heroTitle}
        description={resolvedPost.metaDescription}
        url={`https://yourwebsite.com${resolvedPost.path}`}
        datePublished={new Date().toISOString()}
        dateModified={new Date().toISOString()}
      />

      {faqs.length > 0 && <FAQSchema faqs={faqs} />}

      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://yourwebsite.com/' },
          { name: 'Blog', url: 'https://yourwebsite.com/blog' },
          { name: resolvedPost.heroTitle }
        ]}
      />

      <section className="relative overflow-hidden px-4 sm:px-6 pt-24 pb-14 md:pt-28 md:pb-16">\n
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-24 right-0 w-[320px] h-[320px] rounded-full bg-[radial-gradient(circle_at_center,rgba(106,70,255,0.14),transparent_70%)]" />
          <div className="absolute -bottom-24 left-4 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(44,184,232,0.12),transparent_70%)]" />
        </div>
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-text-secondary">
            <span className="px-3 py-1 rounded-full bg-white border border-border text-[11px]">{resolvedPost.type}</span>
            {tags.map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full bg-white border border-border text-[11px]">{tag}</span>
            ))}
          </div>
          <BlurText
            text={resolvedPost.heroTitle}
            tag="h1"
            mode="word"
            trigger="mount"
            className="text-[32px] sm:text-[42px] lg:text-[54px] font-extrabold text-text-primary leading-[1.05]"
          />
          <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-3xl">
            {resolvedPost.heroSubtitle}
          </p>
          {resolvedPost.quickAnswer && (
            <QuickAnswer answer={resolvedPost.quickAnswer} />
          )}

        </div>
      </section>

      <section className="px-4 sm:px-6 pb-16 md:pb-20">
        <div className="mx-auto max-w-4xl space-y-10">
          {sections.map((section) => (
            <motion.div
              key={section.heading}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl border border-border bg-white/90 p-5 sm:p-6 shadow-sm"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-text-primary">{section.heading}</h2>
              <div className="mt-3 space-y-3 text-text-secondary leading-relaxed">
                {(section.paragraphs ?? []).map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                {section.bullets && (
                  <ul className="list-disc pl-5 space-y-1 text-text-secondary">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}

          <div className="rounded-2xl border border-border bg-white/90 p-5 sm:p-6 shadow-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-text-primary">FAQ</h3>
            <div className="mt-4 space-y-4">
              {faqs.map((faq) => (
                <div key={faq.question} className="rounded-xl border border-border/80 bg-white/90 p-4">
                  <div className="text-sm font-semibold text-text-primary">{faq.question}</div>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          {relatedPosts.length > 0 && (
            <div className="rounded-2xl border border-border bg-[#F9F9F9] p-5 sm:p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-text-primary">Related reading</h3>
                <Link to="/blog" className="text-sm font-semibold text-accent-violet hover:underline">View all</Link>
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedPosts.map((rp) => (
                  <Link
                    key={rp.path}
                    to={rp.path}
                    className="rounded-xl border border-border bg-white p-4 hover:shadow-sm transition-shadow"
                  >
                    <div className="text-xs font-semibold uppercase tracking-[0.15em] text-text-secondary">{rp.tags.join(' • ')}</div>
                    <div className="mt-2 text-base font-semibold text-text-primary">{rp.heroTitle}</div>
                    <div className="mt-2 text-sm text-text-secondary line-clamp-3">{rp.heroSubtitle}</div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-border bg-gradient-to-r from-accent-violet to-[#8B6EFF] text-white p-6 sm:p-7 shadow-soft">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80">Work with us</div>
            <h3 className="mt-2 text-2xl font-bold">Need help building this automation?</h3>
            <p className="mt-2 text-white/80">
              We set up, host, and monitor n8n for BD teams, with Bangla support and WhatsApp updates.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                to="/n8n-automation-services-bangladesh"
                className="rounded-full bg-white text-text-primary px-5 py-3 text-sm font-semibold hover:shadow-lg transition"
              >
                View packages
              </Link>
              <Link
                to="/book-demo"
                className="rounded-full border border-white/70 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
              >
                Book a demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPostPage;
