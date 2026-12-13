import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiGithub, FiExternalLink, FiTrendingUp, FiClock, FiShoppingBag, FiBarChart2, FiDatabase } from 'react-icons/fi'
import {
  SiPython, SiScikitlearn, SiStreamlit, SiFastapi,
  SiPandas, SiNumpy, SiPlotly,
} from 'react-icons/si'

const techIcons = {
  Python: <SiPython color="#3776ab" />,
  'Scikit-learn': <SiScikitlearn color="#f7931e" />,
  Streamlit: <SiStreamlit color="#ff4b4b" />,
  FastAPI: <SiFastapi color="#009688" />,
  Pandas: <SiPandas color="#e70488" />,
  NumPy: <SiNumpy color="#4dabcf" />,
  Plotly: <SiPlotly color="#3f4f75" />,
  SQL: <FiDatabase color="#22d3ee" />,
  'Power BI': <FiBarChart2 color="#f2c811" />,
}

const projects = [
  {
    id: 'demandsense-ai',
    title: 'DemandSense AI – Indian EV Demand Forecasting',
    subtitle: 'Leakage-Safe ML Pipeline & 10-Page BI App',
    icon: <FiTrendingUp size={28} />,
    description:
      'Developed a leakage-safe forecasting pipeline comparing six models, including Random Forest, XGBoost and LightGBM; integrated statistical tests and SHAP explainability. Built a 10-page Streamlit dashboard, FastAPI service, SQL analytics, Excel reports and Power BI-ready star-schema exports.',
    tech: ['Python', 'XGBoost', 'LightGBM', 'Random Forest', 'SHAP', 'Streamlit', 'FastAPI', 'SQL', 'Power BI'],
    gradient: 'from-indigo-500/20 to-cyan-500/20',
    accent: '#6366f1',
    github: 'https://github.com/Kabilan0411/EV-vehicel-Analys',
    live: 'https://ev-vehicel-analys-euamu5mtg8ujzsjrr2kfe4.streamlit.app/',
    features: [
      '6-Model Leakage-Safe Pipeline',
      'SHAP Explainability & Stats',
      '10-Page Streamlit & FastAPI',
      'Power BI Star-Schema Exports',
    ],
    status: 'Live Demo · Completed',
  },
  {
    id: 'food-intel',
    title: 'FOOD INTEL – Food Delivery Analytics & Time Prediction',
    subtitle: 'R² 0.8189 · MAE 3.18 Minutes',
    icon: <FiClock size={28} />,
    description:
      'Analyzed 45,593 training records and tuned Random Forest using RandomizedSearchCV, achieving a validation R² of 0.8189 and MAE of 3.18 minutes. Built an 8-page dashboard with live predictions, feature importance, and downloadable predictions for 11,399 unlabeled test records.',
    tech: ['Python', 'Scikit-learn', 'Random Forest', 'Pandas', 'NumPy', 'Streamlit', 'Plotly'],
    gradient: 'from-purple-500/20 to-pink-500/20',
    accent: '#a855f7',
    github: 'https://github.com/Kabilan0411/Food-Delivery-Analytics',
    live: 'https://food-delivery-analytics-ph4kxhdrz8gnxsltggtewd.streamlit.app/',
    features: [
      '45,593 Training Records',
      'R² 0.8189 · MAE 3.18 min',
      'RandomizedSearchCV Tuning',
      '8-Page App & 11,399 Predictions',
    ],
    status: 'Live Demo · Completed',
  },
  {
    id: 'amazon-retail-intelligence',
    title: 'Amazon India Retail Sales Intelligence & Demand Forecasting',
    subtitle: 'Time Series Forecasting & 9-Page Dashboard',
    icon: <FiShoppingBag size={28} />,
    description:
      'Analyzed 9,000 synthetic orders across 10 states and 8 product categories to identify revenue, profitability, and seasonal trends. Compared SARIMA, Holt-Winters, and Linear Regression for six-month forecasts and built a 9-page dashboard with Excel reports and Power BI-ready exports.',
    tech: ['Python', 'Statsmodels', 'SARIMA', 'Holt-Winters', 'Pandas', 'Streamlit', 'Power BI', 'Excel'],
    gradient: 'from-emerald-500/20 to-teal-500/20',
    accent: '#10b981',
    github: 'https://github.com/Kabilan0411/Amazan-Indian-Retail-Intelligence',
    live: 'https://amazan-indian-retail-intelligence-nz33sk8neyuywoz6cktfde.streamlit.app/',
    features: [
      '9,000 Orders · 10 States',
      'SARIMA & Holt-Winters',
      '6-Month Sales Forecasts',
      '9-Page BI & Excel Reports',
    ],
    status: 'Live Demo · Completed',
  },
]

const ProjectCard = ({ project, index, inView }) => (
  <motion.div
    className="glass-card group overflow-hidden flex flex-col h-full"
    initial={{ opacity: 0, y: 50 }}
    animate={inView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.6, delay: index * 0.15 }}
    whileHover={{ y: -6 }}
  >
    {/* Top gradient banner */}
    <div
      className={`relative h-44 bg-gradient-to-br ${project.gradient} flex flex-col items-center justify-center gap-2 overflow-hidden px-4`}
    >
      {/* Decorative circles */}
      <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20"
        style={{ background: project.accent }} />
      <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full opacity-10"
        style={{ background: project.accent }} />

      {/* Project icon */}
      <div className="relative z-10 w-16 h-16 rounded-2xl glass-card flex items-center justify-center"
        style={{ border: `1px solid ${project.accent}44`, color: project.accent }}>
        {project.icon}
      </div>
      <span className="relative z-10 text-xs font-mono text-slate-300 bg-dark/50 px-3 py-1 rounded-full border border-white/10">
        {project.subtitle}
      </span>

      {/* Status badge */}
      <div className="absolute top-4 right-4 text-xs font-medium px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
        {project.status}
      </div>
    </div>

    {/* Content */}
    <div className="flex flex-col flex-1 p-6">
      <h3 className="text-lg font-bold text-white mb-3 group-hover:text-primary transition-colors">
        {project.title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
        {project.description}
      </p>

      {/* Features */}
      <div className="grid grid-cols-2 gap-1.5 mb-5">
        {project.features.map((f) => (
          <div key={f} className="flex items-center gap-1.5 text-xs text-slate-400">
            <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: project.accent }} />
            <span>{f}</span>
          </div>
        ))}
      </div>

      {/* Tech chips */}
      <div className="flex flex-wrap gap-2 mb-5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg bg-white/5 border border-white/8 text-slate-300"
          >
            {techIcons[t] && <span className="text-sm">{techIcons[t]}</span>}
            {t}
          </span>
        ))}
      </div>

      {/* Action buttons */}
      <div className="flex gap-3">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          id={`${project.id}-github`}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white transition-all duration-300 bg-white/5 hover:bg-white/10 border border-white/8 hover:border-white/20"
        >
          <FiGithub size={15} />
          Source Code
        </a>
        <a
          href={project.live}
          target={project.live.startsWith('http') ? '_blank' : undefined}
          rel={project.live.startsWith('http') ? 'noopener noreferrer' : undefined}
          id={`${project.id}-live`}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium text-white transition-all duration-300"
          style={{ background: `${project.accent}22`, border: `1px solid ${project.accent}44` }}
        >
          <FiExternalLink size={15} />
          Live Demo
        </a>
      </div>
    </div>
  </motion.div>
)

const Projects = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-center text-primary font-mono text-sm mb-2 tracking-widest uppercase">My Work</p>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Predictive modeling, forecasting pipelines, and multi-page analytics dashboards built end to end
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          <a
            href="https://github.com/Kabilan0411"
            target="_blank"
            rel="noopener noreferrer"
            id="view-all-projects-btn"
            className="btn-secondary inline-flex"
          >
            <FiGithub />
            View All Projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
