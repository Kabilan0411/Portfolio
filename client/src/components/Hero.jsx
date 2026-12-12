import { motion } from 'framer-motion'
import profilePic from '../assets/photo1.jpeg'
import resumePdf from '../assets/M.KABILAN_Resume.pdf'
import { TypeAnimation } from 'react-type-animation'
import { Link } from 'react-scroll'
import { FiDownload, FiMail, FiGithub, FiLinkedin, FiArrowDown } from 'react-icons/fi'

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid opacity-40" />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8">
          {/* Left — Text */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Greeting badge */}
            <motion.div
              className="inline-flex items-center gap-2 badge mb-6"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span>Available for Opportunities</span>
            </motion.div>

            {/* Name */}
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              <span className="text-white">Hi, I'm </span>
              <span className="gradient-text">Kabilan M</span>
            </motion.h1>

            {/* Typing animation */}
            <motion.div
              className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-300 mb-6 h-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <TypeAnimation
                sequence={[
                  'Data Scientist', 2000,
                  'Machine Learning Engineer', 2000,
                  'Data Analyst', 2000,
                  'Forecasting Specialist', 2000,
                  'BI & Python Developer', 2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                style={{ color: '#a855f7' }}
              />
            </motion.div>

            {/* Bio */}
            <motion.p
              className="text-slate-400 text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              Computer Science Engineering graduate with hands-on project experience in Python, SQL,
              machine learning, statistical analysis, and time series forecasting. Built predictive models,
              automated analytics pipelines, and interactive dashboards to support business decision-making.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <a
                href={resumePdf}
                download="M_Kabilan_Resume.pdf"
                className="btn-primary"
                id="download-resume-btn"
              >
                <FiDownload />
                Download Resume
              </a>
              <Link to="contact" smooth duration={700} offset={-80}>
                <button className="btn-secondary" id="contact-me-btn">
                  <FiMail />
                  Contact Me
                </button>
              </Link>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              {[
                { href: 'https://www.linkedin.com/in/kabilan-m-a81bab300', icon: <FiLinkedin />, label: 'LinkedIn', id: 'hero-linkedin' },
                { href: 'https://github.com/Kabilan0411', icon: <FiGithub />, label: 'GitHub', id: 'hero-github' },
                { href: 'mailto:mkabilan2878@gmail.com', icon: <FiMail />, label: 'Email', id: 'hero-email' },
              ].map((s) => (
                <motion.a
                  key={s.id}
                  href={s.href}
                  id={s.id}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-11 h-11 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-primary transition-all duration-300 hover:border-primary/40"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Avatar */}
          <motion.div
            className="flex-shrink-0 flex justify-center"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          >
            <div className="relative">
              {/* Outer ring */}
              <motion.div
                className="absolute -inset-4 rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg, #6366f1, #a855f7, #22d3ee, #6366f1)',
                  padding: '2px',
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              >
                <div className="w-full h-full rounded-full bg-dark" />
              </motion.div>

              {/* Second ring */}
              <motion.div
                className="absolute -inset-8 rounded-full border border-primary/20"
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                {[0, 90, 180, 270].map((deg) => (
                  <div
                    key={deg}
                    className="absolute w-2 h-2 rounded-full bg-primary"
                    style={{
                      top: '50%',
                      left: '50%',
                      transform: `rotate(${deg}deg) translate(calc(50% + 2rem)) translate(-50%, -50%)`,
                    }}
                  />
                ))}
              </motion.div>

              {/* Avatar circle */}
              <motion.div
                className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden"
                style={{
                  border: '2px solid rgba(99,102,241,0.4)',
                  boxShadow: '0 0 60px rgba(99,102,241,0.25), 0 0 120px rgba(168,85,247,0.12)',
                }}
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* Profile Image */}
                <img
                  src={profilePic}
                  alt="Kabilan M — Data Science & Machine Learning"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 8%',
                    display: 'block',
                  }}
                  onError={(e) => {
                    e.target.onerror = null
                    e.target.style.display = 'none'
                    e.target.parentElement.style.background = 'linear-gradient(135deg, #0a0f2e, #1a0a3e)'
                    const fallback = document.createElement('div')
                    fallback.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:3rem;font-weight:900;background:linear-gradient(135deg,#6366f1,#a855f7);color:white'
                    fallback.innerText = 'KM'
                    e.target.parentElement.appendChild(fallback)
                  }}
                />
                {/* Subtle bottom gradient fade */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1/4"
                  style={{ background: 'linear-gradient(to top, rgba(5,8,22,0.4), transparent)' }}
                />

              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll down indicator */}
        <motion.div
          className="flex justify-center mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <Link to="about" smooth duration={700} offset={-80} className="cursor-pointer">
            <motion.div
              className="flex flex-col items-center gap-2 text-slate-500 hover:text-primary transition-colors"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-xs font-mono">scroll down</span>
              <FiArrowDown size={16} />
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
