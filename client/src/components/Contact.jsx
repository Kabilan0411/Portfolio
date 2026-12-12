import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiSend, FiUser, FiMail, FiMessageSquare, FiAlertCircle, FiCheckCircle, FiGithub, FiLinkedin, FiMapPin, FiPhone } from 'react-icons/fi'
import axios from 'axios'

// API base URL — reads from .env (VITE_API_URL), falls back to localhost:5000
const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '')

const Contact = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState({ type: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (status.message) setStatus({ type: '', message: '' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus({ type: '', message: '' })

    try {
      const res = await axios.post(`${API_BASE}/api/contact`, form)
      setStatus({ type: 'success', message: res.data.message })
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Couldn't send the message. Please try again or reach out via email."
      setStatus({ type: 'error', message: msg })
    } finally {
      setLoading(false)
    }
  }


  const contactInfo = [
    { icon: <FiMail />, label: 'Email', value: 'mkabilan2878@gmail.com', href: 'mailto:mkabilan2878@gmail.com', id: 'contact-email-link' },
    { icon: <FiPhone />, label: 'Phone', value: '+91 9363258320', href: 'tel:+919363258320', id: 'contact-phone-link' },
    { icon: <FiLinkedin />, label: 'LinkedIn', value: 'linkedin.com/in/kabilan-m-a81bab300', href: 'https://www.linkedin.com/in/kabilan-m-a81bab300', id: 'contact-linkedin-link' },
    { icon: <FiGithub />, label: 'GitHub', value: 'github.com/Kabilan0411', href: 'https://github.com/Kabilan0411', id: 'contact-github-link' },
    { icon: <FiMapPin />, label: 'Location', value: 'Chennai, Tamil Nadu, India', href: null, id: 'contact-location' },
  ]

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/8 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-center text-primary font-mono text-sm mb-2 tracking-widest uppercase">Get in Touch</p>
          <h2 className="section-title">Contact Me</h2>
          <p className="section-subtitle">
            Have a project in mind or want to collaborate? I'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left — Info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="glass-card p-8">
              <h3 className="text-xl font-bold text-white mb-3">Let's Work Together</h3>
              <p className="text-slate-400 leading-relaxed mb-6">
                I'm currently open to Data Science, Machine Learning, and Data Analyst internships and full-time
                roles. Whether you want to discuss predictive modeling, BI dashboards, or an opportunity,
                my inbox is always open.
              </p>

              <div className="space-y-4">
                {contactInfo.map((info, i) => (
                  <motion.div
                    key={info.id}
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 }}
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary flex-shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">{info.label}</p>
                      {info.href ? (
                        <a
                          href={info.href}
                          id={info.id}
                          target={info.href.startsWith('http') ? '_blank' : undefined}
                          rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-sm text-slate-200 hover:text-primary transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-sm text-slate-200" id={info.id}>{info.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Availability card */}
            <div className="glass-card p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
                <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Available for Opportunities</p>
                <p className="text-slate-400 text-xs mt-0.5">
                  Open to Data Science, ML &amp; Data Analyst roles starting 2026
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            className="glass-card p-8"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h3 className="text-xl font-bold text-white mb-6">Send a Message</h3>

            <form onSubmit={handleSubmit} className="space-y-5" id="contact-form">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-xs text-slate-400 mb-1.5 font-medium">
                  Full Name *
                </label>
                <div className="relative">
                  <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="input-field pl-10"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-xs text-slate-400 mb-1.5 font-medium">
                  Email Address *
                </label>
                <div className="relative">
                  <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="input-field pl-10"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-xs text-slate-400 mb-1.5 font-medium">
                  Subject *
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  className="input-field"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs text-slate-400 mb-1.5 font-medium">
                  Message *
                </label>
                <div className="relative">
                  <FiMessageSquare className="absolute left-3.5 top-4 text-slate-500 text-sm" />
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project or inquiry..."
                    value={form.message}
                    onChange={handleChange}
                    required
                    className="input-field pl-10 resize-none"
                  />
                </div>
              </div>

              {/* Status message */}
              {status.message && (
                <motion.div
                  className={`flex items-center gap-3 p-4 rounded-xl text-sm ${
                    status.type === 'success'
                      ? 'bg-green-500/15 text-green-400 border border-green-500/30'
                      : 'bg-red-500/15 text-red-400 border border-red-500/30'
                  }`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {status.type === 'success' ? <FiCheckCircle /> : <FiAlertCircle />}
                  {status.message}
                </motion.div>
              )}

              {/* Submit */}
              <motion.button
                type="submit"
                id="contact-submit-btn"
                disabled={loading}
                className="w-full btn-primary justify-center py-3.5 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={!loading ? { scale: 1.02 } : {}}
                whileTap={!loading ? { scale: 0.98 } : {}}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <FiSend />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
