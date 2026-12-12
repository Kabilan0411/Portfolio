import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiBriefcase, FiAward } from 'react-icons/fi'

const experiences = [
  {
    type: 'experience',
    title: 'Data Science & ML Pipeline Development',
    org: 'Hands-on Predictive Modeling Projects',
    period: '2025 – 2026',
    description:
      'Designed leakage-safe ML and time series forecasting pipelines comparing Random Forest, XGBoost, LightGBM, SARIMA, and Holt-Winters. Integrated statistical hypothesis testing, RandomizedSearchCV tuning, SHAP explainability, and FastAPI model serving.',
    tags: ['Python', 'XGBoost', 'LightGBM', 'SHAP', 'FastAPI'],
    color: '#6366f1',
  },
  {
    type: 'experience',
    title: 'Data Analytics & BI Dashboard Engineering',
    org: 'End-to-End Analytics & Reporting',
    period: '2024 – 2026',
    description:
      'Analyzed tens of thousands of delivery and retail records using SQL, Pandas, and SciPy. Built 8–10 page interactive Streamlit applications with live predictions, automated Excel workbooks, and Power BI-ready star-schema exports.',
    tags: ['SQL', 'Pandas', 'Streamlit', 'Power BI', 'PostgreSQL'],
    color: '#a855f7',
  },
]

const certifications = [
  {
    type: 'cert',
    title: 'SQL for Data Science',
    org: 'Certification',
    period: 'Data & Databases',
    description:
      'Focused on analytical SQL querying, joins, aggregations, filtering, and preparing structured datasets from relational databases for downstream analysis and modeling.',
    tags: ['SQL', 'SQLite', 'PostgreSQL', 'Data Analysis'],
    color: '#22d3ee',
  },
  {
    type: 'cert',
    title: 'Free Data Analyst Course',
    org: 'Certification',
    period: 'Analytics & BI',
    description:
      'Covered data cleaning, exploratory data analysis (EDA), spreadsheet reporting in Excel, KPI tracking, and building business intelligence dashboards.',
    tags: ['EDA', 'Excel', 'Power BI', 'Data Cleaning'],
    color: '#10b981',
  },
]

const TimelineItem = ({ item, index, inView, side }) => (
  <motion.div
    className={`flex ${side === 'left' ? 'md:flex-row-reverse' : 'md:flex-row'} gap-4 md:gap-8 items-start`}
    initial={{ opacity: 0, x: side === 'left' ? -40 : 40 }}
    animate={inView ? { opacity: 1, x: 0 } : {}}
    transition={{ duration: 0.6, delay: index * 0.15 }}
  >
    {/* Card */}
    <div className="flex-1">
      <div className="glass-card-hover p-5">
        <div className="flex items-start justify-between mb-2 gap-2 flex-wrap">
          <div>
            <h4 className="font-bold text-white text-sm">{item.title}</h4>
            <p className="text-sm mt-0.5" style={{ color: item.color }}>{item.org}</p>
          </div>
          <span className="text-xs text-slate-500 font-mono bg-white/5 px-2 py-1 rounded-md whitespace-nowrap">
            {item.period}
          </span>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed mb-3">{item.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((t) => (
            <span key={t} className="text-xs px-2 py-0.5 rounded-md" style={{ background: `${item.color}15`, color: item.color, border: `1px solid ${item.color}30` }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>

    {/* Dot */}
    <div className="hidden md:flex flex-col items-center pt-4 flex-shrink-0">
      <div className="w-4 h-4 rounded-full border-2 border-white/20"
        style={{ background: item.color, boxShadow: `0 0 12px ${item.color}80` }} />
    </div>

    {/* Spacer for alternating layout */}
    <div className="flex-1 hidden md:block" />
  </motion.div>
)

const Experience = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="experience" className="relative py-24 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <p className="text-center text-primary font-mono text-sm mb-2 tracking-widest uppercase">My Journey</p>
          <h2 className="section-title">Experience & Certifications</h2>
          <p className="section-subtitle">
            A timeline of my professional growth, hands-on experience, and recognized achievements
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience */}
          <div>
            <motion.div
              className="flex items-center gap-3 mb-8"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <FiBriefcase className="text-primary" />
              </div>
              <h3 className="text-xl font-bold text-white">Experience</h3>
            </motion.div>

            <div className="relative space-y-6 pl-6 border-l-2 border-primary/20">
              {experiences.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="relative"
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.15 }}
                >
                  <div className="absolute -left-[33px] top-4 w-4 h-4 rounded-full border-2 border-dark"
                    style={{ background: item.color, boxShadow: `0 0 10px ${item.color}80` }} />
                  <div className="glass-card-hover p-5">
                    <div className="flex items-start justify-between mb-2 gap-2 flex-wrap">
                      <div>
                        <h4 className="font-bold text-white text-sm">{item.title}</h4>
                        <p className="text-sm mt-0.5" style={{ color: item.color }}>{item.org}</p>
                      </div>
                      <span className="text-xs text-slate-500 font-mono bg-white/5 px-2 py-1 rounded-md">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed mb-3">{item.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((t) => (
                        <span key={t} className="text-xs px-2 py-0.5 rounded-md"
                          style={{ background: `${item.color}15`, color: item.color, border: `1px solid ${item.color}30` }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <motion.div
              className="flex items-center gap-3 mb-8"
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
                <FiAward className="text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-white">Certifications</h3>
            </motion.div>

            <div className="relative space-y-6 pl-6 border-l-2 border-secondary/20">
              {certifications.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="relative"
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.15 }}
                >
                  <div className="absolute -left-[33px] top-4 w-4 h-4 rounded-full border-2 border-dark"
                    style={{ background: item.color, boxShadow: `0 0 10px ${item.color}80` }} />
                  <div className="glass-card-hover p-5">
                    <div className="flex items-start justify-between mb-2 gap-2 flex-wrap">
                      <div>
                        <h4 className="font-bold text-white text-sm">{item.title}</h4>
                        <p className="text-sm mt-0.5" style={{ color: item.color }}>{item.org}</p>
                      </div>
                      <span className="text-xs text-slate-500 font-mono bg-white/5 px-2 py-1 rounded-md">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed mb-3">{item.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((t) => (
                        <span key={t} className="text-xs px-2 py-0.5 rounded-md"
                          style={{ background: `${item.color}15`, color: item.color, border: `1px solid ${item.color}30` }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
