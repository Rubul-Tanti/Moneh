import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { fadeUpVariants, inViewOptions, staggerVariants } from './motion'
import { posts } from '../blog'

export function Blog() {
  return (
    <section className="blog-page">
      <div className="wrap">
        <motion.div
          className="blog-intro"
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          viewport={inViewOptions}
        >
          <p className="wy-lab">Moneh Journal</p>
          <h1>Ideas for building useful digital products.</h1>
          <p>
            Practical thinking on product design, development, AI and digital
            growth—written for founders, teams and ambitious businesses.
          </p>
        </motion.div>

        <motion.div
          className="blog-grid"
          variants={staggerVariants}
          initial="hidden"
          animate="visible"
          viewport={inViewOptions}
        >
          {posts.map((post, index) => (
            <motion.article
              key={post.title}
              className="blog-card"
              variants={fadeUpVariants}
              whileHover={{ y: -5 }}
            >
              <Link
                to={`/blog/${post.slug}`}
                className="blog-card-overlay"
                aria-label={`Read ${post.title}`}
              />
              <div className="blog-card-top">
                <span>{post.category}</span>
                <time>{post.date}</time>
              </div>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <span className="blog-card-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className=" blog-card-read" aria-hidden="true">Read article →</span>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export function BlogPostPage() {
  const { slug } = useParams()
  const post = posts.find((item) => item.slug === slug)

  if (!post) return <Navigate to="/blog" replace />

  return (
    <article className="blog-post-page">
      <div className="wrap">
        <Link to="/blog" className="blog-post-back">
          ← All articles
        </Link>

        <motion.header
          className="blog-post-header"
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
        >
          <p className="blog-post-meta">
            <span>{post.category}</span>
            <time>{post.date}</time>
          </p>
          <h1>{post.title}</h1>
          <p className="blog-post-excerpt">{post.excerpt}</p>
        </motion.header>

        <motion.div
          className="blog-post-body"
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              a: ({ href, children }) =>
                href?.startsWith('/') ? (
                  <Link to={href}>{children}</Link>
                ) : (
                  <a
                    href={href}
                    target={href?.startsWith('http') ? '_blank' : undefined}
                    rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {children}
                  </a>
                ),
            }}
          >
            {post.content}
          </ReactMarkdown>

          <div className="blog-post-cta">
            <p>Need help putting these ideas into practice?</p>
            <Link to="/contact#contact-options" className="btn">
              Talk to Moneh <span aria-hidden="true">→</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </article>
  )
}
