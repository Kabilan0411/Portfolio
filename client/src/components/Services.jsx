import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiCpu, FiTrendingUp, FiBarChart2, FiDatabase } from 'react-icons/fi'

const services = [
  {
    id: 'ml',
    icon: <FiCpu size={28} />,
    title: 'Machine Learning & Modeling',
    description:
      'End-to-end predictive modeling with Scikit-learn, Random Forest, Gradient Boosting, XGBoost, and LightGBM — backed by feature engineering, hyperparameter tuning, and SHAP explainability.',
    features: ['Leakage-Safe Pipelines', 'XGBoost & LightGBM', 'SHAP Explainability', 'RandomizedSearchCV Tuning'],
    color: '#6366f1',
    gradient: 'from-indigo-500/20 to-purple-500/20',
  },
  {
    id: 'forecasting',
    icon: <FiTrendingUp size={28} />,
    title: 'Time Series Forecasting',
    description:
      'Multi-model demand and sales forecasting using SARIMA, Holt-Winters, Statsmodels, and SciPy with hypothesis testing and rigorous evaluation across MAE, RMSE, MAPE, and R².',
    features: ['SARIMA & Holt-Winters', 'Statistical Hypothesis Testing', 'Cross-Validation', 'MAE / RMSE / MAPE / R²'],
    color: '#a855f7',
    gradient: 'from-purple-500/20 to-pink-500/20',
  },
  {
    id: 'bi',
    icon: <FiBarChart2 size={28} />,
    title: 'BI & Interactive Dashboards',
    description:
      'Decision-ready multi-page Streamlit applications, Plotly/Seaborn visualizations, automated Excel workbooks, and Power BI-ready star-schema data exports with DAX metrics.',
    features: ['Multi-Page Streamlit Apps', 'Power BI & DAX', 'Plotly & Seaborn Visuals', 'Automated Excel Reports'],
    color: '#22d3ee',
    gradient: 'from-cyan-500/20 to-teal-500/20',
  },
  {
    id: 'pipelines',
    icon: <FiDatabase size={28} />,
    title: 'Data Pipelines, SQL & APIs',
    description:
      'Clean ETL workflows in Python, Pandas, and NumPy paired with SQLite/PostgreSQL analytics schemas, FastAPI inference endpoints, and automated Pytest validation.',
    features: ['SQLite & PostgreSQL', 'Pandas & NumPy ETL', 'FastAPI Model Serving', 'Pytest & Git Workflows'],
    color: '#10b981',
    gradient: 'from-emerald-500/20 to-green-500/20',
  },
]

const Services = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="services" className="relative py-24 overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-center text-primary font-mono text-sm mb-2 tracking-widest uppercase">What I Offer</p>
          <h2 className="section-title">Services</h2>
          <p className="section-subtitle">
            Data science, machine learning, forecasting, and analytics capabilities built for real-world decisions
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              className="glass-card group flex flex-col p-6 cursor-default relative overflow-hidden transition-all duration-400"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              style={{ '--accent': service.color }}
            >
              {/* Hover glow bg */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-400`}
              />

              {/* Icon */}
              <motion.div
                className="relative w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300"
                style={{ background: `${service.color}20`, color: service.color }}
                whileHover={{ scale: 1.1 }}
              >
                {service.icon}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ boxShadow: `0 0 20px ${service.color}60` }}
                />
              </motion.div>

              {/* Content */}
              <div className="relative flex-1 flex flex-col">
                <h3 className="font-bold text-white text-base mb-3 group-hover:text-white transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">
                  {service.description}
                </p>

                {/* Features list */}
                <ul className="space-y-2">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-slate-400">
                      <div className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: service.color }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom border accent */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: `linear-gradient(90deg, transparent, ${service.color}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
        >
          <p className="text-slate-400 mb-4">
            Interested in working together? Let's build something amazing.
          </p>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="btn-primary inline-flex"
            id="services-cta-btn"
          >
            Start a Project
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
