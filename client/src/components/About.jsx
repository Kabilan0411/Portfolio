import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiBookOpen, FiAward, FiTarget, FiUser } from 'react-icons/fi'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' },
  }),
}

const About = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
        >
          <p className="text-center text-primary font-mono text-sm mb-2 tracking-widest uppercase">Get to Know Me</p>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Turning raw data into predictive models, forecasting pipelines, and decision-ready BI dashboards
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left — Summary */}
          <motion.div
            className="space-y-6"
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={fadeUp}
            custom={1}
          >
            {/* Profile card */}
            <div className="glass-card p-6 space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <FiUser className="text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-white">Professional Summary</h3>
              </div>
              <p className="text-slate-400 leading-relaxed">
                I am <span className="text-primary font-medium">M Kabilan</span>, a Computer Science Engineering
                graduate from Christ The King Engineering College with hands-on project experience in{' '}
                <span className="text-secondary font-medium">Data Science, Machine Learning, and Data Analytics</span>.
              </p>
              <p className="text-slate-400 leading-relaxed">
                Working across Python, SQL, statistical analysis, and time series forecasting, I build leakage-safe
                predictive pipelines using Scikit-learn, Random Forest, XGBoost, LightGBM, SARIMA, and Holt-Winters,
                paired with SHAP explainability and rigorous cross-validation.
              </p>
              <p className="text-slate-400 leading-relaxed">
                Beyond modeling, I focus on end-to-end delivery — deploying FastAPI services, PostgreSQL/SQLite
                analytics layers, multi-page Streamlit apps, Excel reports, and Power BI-ready star-schema exports
                that support clear business decision-making.
              </p>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: '3+', label: 'End-to-End ML Projects' },
                { value: '7.9', label: 'B.E. CSE CGPA' },
                { value: '25+', label: 'DS & BI Tools' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="glass-card-hover p-4 text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <div className="text-2xl font-black gradient-text">{stat.value}</div>
                  <div className="text-slate-500 text-xs mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Education + Objective */}
          <div className="space-y-6">
            {/* Education */}
            <motion.div
              className="glass-card p-6"
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={fadeUp}
              custom={2}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                  <FiBookOpen className="text-secondary" />
                </div>
                <h3 className="text-lg font-semibold text-white">Education</h3>
              </div>

              <div className="relative pl-5 border-l-2 border-primary/30">
                <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-primary" />
                <div className="mb-1">
                  <h4 className="font-semibold text-white text-sm">
                    B.E. Computer Science and Engineering
                  </h4>
                  <p className="text-primary text-sm mt-0.5">Christ The King Engineering College</p>
                  <p className="text-slate-500 text-xs mt-1">2022 – 2026</p>
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <div className="badge">
                    <FiAward className="text-yellow-400" />
                    <span>CGPA: 7.9 / 10</span>
                  </div>
                  <div className="badge">
                    <span>Anna University</span>
                  </div>
                </div>

                <div className="mt-4 p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <p className="text-xs text-slate-400">
                    <span className="text-primary font-medium">Focus areas:</span> Data Science, Machine Learning,
                    Statistical Analysis, Time Series Forecasting, Database Management Systems (SQL),
                    and Business Intelligence.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Career Objective */}
            <motion.div
              className="glass-card p-6"
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={fadeUp}
              custom={3}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                  <FiTarget className="text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-white">Career Objective</h3>
              </div>
              <p className="text-slate-400 leading-relaxed text-sm">
                To join a data-driven engineering or analytics team as a Data Scientist, ML Engineer, or Data Analyst
                where I can apply Python, SQL, predictive modeling, time series forecasting, and interactive BI
                dashboards to turn complex datasets into measurable business outcomes.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Data Science', 'Machine Learning', 'Data Analytics', 'Chennai / Remote'].map((t) => (
                  <span key={t} className="badge text-xs">{t}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
