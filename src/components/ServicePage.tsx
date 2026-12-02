import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { fadeUpVariants } from './motion'
import { getServiceBySlug } from '../services'

export function ServicePage() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)

  if (!service) return <Navigate to="/" replace />

  return (
    <article className="service-page">
      <section className="service-hero">
        <div className="wrap">
          <Link to="/#e2e" className="service-back">← What we do</Link>
          <motion.div
            className="service-hero-content"
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
          >
            <p className="wy-lab">Moneh Services</p>
            <h1>{service.title}</h1>
            <p className="service-lede">{service.description}</p>
            <Link to="/contact#contact-options" className="btn">
              Discuss your project <span aria-hidden="true">→</span>
            </Link>
          </motion.div>
        </div>
      </section>

      <div className="wrap service-content">
        <section className="service-overview">
          <div>
            <p className="wy-lab">A considered approach</p>
            <h2>Built around your business and the people you serve.</h2>
          </div>
          <div>
            <p>{service.intro}</p>
            <p className="service-audience"><strong>Who it’s for:</strong> {service.audience}</p>
          </div>
        </section>

        <section className="service-details">
          <div className="service-detail-card">
            <p className="wy-lab">What we do</p>
            <h2>What this service can include</h2>
            <ul>
              {service.deliverables.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="service-detail-card service-outcomes">
            <p className="wy-lab">The value</p>
            <h2>Designed to move you forward</h2>
            <ul>
              {service.outcomes.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </section>

        <section className="service-process">
          <p className="wy-lab">How we work</p>
          <h2>A clear path from idea to impact.</h2>
          <div className="service-process-grid">
            {service.process.map((step, index) => (
              <article key={step.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="service-faq">
          <p className="wy-lab">FAQs</p>
          <h2>Common questions about {service.name.toLowerCase()}.</h2>
          {service.faqs.map((faq) => (
            <article key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </section>

        <section className="service-bottom-cta">
          <div>
            <p className="wy-lab">Let’s build something useful</p>
            <h2>Have a project in mind?</h2>
          </div>
          <Link to="/contact#contact-options" className="btn">
            Talk to Moneh <span aria-hidden="true">→</span>
          </Link>
        </section>
      </div>
    </article>
  )
}
