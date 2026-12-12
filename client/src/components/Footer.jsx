import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { FiGithub, FiLinkedin, FiMail, FiCode, FiHeart, FiArrowUp } from 'react-icons/fi'

const navLinks = [
  { label: 'Home', to: 'hero' },
  { label: 'About', to: 'about' },
  { label: 'Skills', to: 'skills' },
  { label: 'Projects', to: 'projects' },
  { label: 'Experience', to: 'experience' },
  { label: 'Services', to: 'services' },
  { label: 'Contact', to: 'contact' },
]

const socials = [
  { icon: <FiLinkedin size={18} />, href: 'https://www.linkedin.com/in/kabilan-m-a81bab300', label: 'LinkedIn', id: 'footer-linkedin' },
  { icon: <FiGithub size={18} />, href: 'https://github.com/Kabilan0411', label: 'GitHub', id: 'footer-github' },
  { icon: <FiMail size={18} />, href: 'mailto:mkabilan2878@gmail.com', label: 'Email', id: 'footer-email' },
]

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/5 overflow-hidden">
      {/* Gradient top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #6366f1, #a855f7, transparent)' }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-20 bg-primary/10 blur-2xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section */}
        <div className="py-12 grid md:grid-cols-3 gap-10 items-start">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <FiCode className="text-white" />
              </div>
              <div>
                <p className="font-bold text-white text-lg">Kabilan M</p>
                <p className="text-slate-500 text-xs">Data Science | Machine Learning | Data Analytics</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Building predictive models, time series forecasting pipelines, and interactive
              dashboards with Python, SQL, ML, and BI tools.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.id}
                  href={s.href}
                  id={s.id}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-slate-400 hover:text-primary transition-all duration-300 hover:border-primary/40"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5">Quick Links</h4>
            <nav className="grid grid-cols-2 gap-y-2 gap-x-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth
                  duration={600}
                  offset={-80}
                  className="text-slate-400 hover:text-primary text-sm cursor-pointer transition-colors duration-200 flex items-center gap-1.5 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/0 group-hover:bg-primary transition-colors" />
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Tech stack */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {['Python', 'SQL', 'Scikit-learn', 'XGBoost', 'LightGBM', 'SHAP', 'Streamlit', 'Power BI', 'FastAPI', 'PostgreSQL'].map((t) => (
                <span key={t} className="badge text-xs">{t}</span>
              ))}
            </div>
            <div className="mt-5 p-3 rounded-xl bg-primary/10 border border-primary/20">
              <p className="text-xs text-slate-400">
                <span className="text-primary font-medium">Open to opportunities</span><br />
                B.E. CSE (2026) · Chennai, Tamil Nadu · Data Science &amp; Analytics roles
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/5" />

        {/* Bottom bar */}
        {/* <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm flex items-center gap-1.5">
            © {year} Kabilan M. Made with
            <FiHeart className="text-red-400" size={12} />
            using React &amp; Node.js
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            id="footer-back-to-top"
            className="flex items-center gap-2 text-slate-500 hover:text-primary text-sm transition-colors duration-200"
          >
            Back to top
            <FiArrowUp size={14} />
          </button>
        </div> */}
      </div>
    </footer>
  )
}

export default Footer
