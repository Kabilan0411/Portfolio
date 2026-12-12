import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  FiCode, FiCpu, FiTrendingUp, FiBarChart2, FiDatabase,
  FiSliders, FiLayers, FiActivity, FiPieChart, FiFileText, FiCheckCircle,
} from 'react-icons/fi'
import {
  SiPython, SiPandas, SiNumpy, SiScikitlearn, SiScipy,
  SiPlotly, SiStreamlit, SiSqlite, SiPostgresql, SiFastapi,
  SiGit, SiGithub, SiJupyter, SiPytest,
} from 'react-icons/si'

const categories = [
  {
    id: 'programming',
    label: 'Programming & Data',
    icon: <FiCode />,
    color: '#6366f1',
    skills: [
      { name: 'Python', icon: <SiPython color="#3776ab" />, level: 92 },
      { name: 'SQL', icon: <FiDatabase color="#22d3ee" />, level: 88 },
      { name: 'Pandas', icon: <SiPandas color="#e70488" />, level: 90 },
      { name: 'NumPy', icon: <SiNumpy color="#4dabcf" />, level: 88 },
      { name: 'EDA & Data Cleaning', icon: <FiSliders color="#818cf8" />, level: 90 },
      { name: 'Feature Engineering', icon: <FiLayers color="#a5b4fc" />, level: 86 },
    ],
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    icon: <FiCpu />,
    color: '#a855f7',
    skills: [
      { name: 'Scikit-learn', icon: <SiScikitlearn color="#f7931e" />, level: 90 },
      { name: 'Random Forest', icon: <FiCpu color="#c084fc" />, level: 90 },
      { name: 'Gradient Boosting', icon: <FiTrendingUp color="#a855f7" />, level: 86 },
      { name: 'XGBoost', icon: <FiActivity color="#22d3ee" />, level: 88 },
      { name: 'LightGBM', icon: <FiActivity color="#10b981" />, level: 86 },
      { name: 'SHAP Explainability', icon: <FiBarChart2 color="#f472b6" />, level: 84 },
    ],
  },
  {
    id: 'stats',
    label: 'Statistics & Forecasting',
    icon: <FiTrendingUp />,
    color: '#22d3ee',
    skills: [
      { name: 'SciPy & Statsmodels', icon: <SiScipy color="#8caaee" />, level: 86 },
      { name: 'Hypothesis Testing', icon: <FiCheckCircle color="#22d3ee" />, level: 85 },
      { name: 'SARIMA & Holt-Winters', icon: <FiTrendingUp color="#38bdf8" />, level: 88 },
      { name: 'Cross-Validation', icon: <FiLayers color="#67e8f9" />, level: 88 },
      { name: 'MAE / RMSE / MAPE / R²', icon: <FiBarChart2 color="#06b6d4" />, level: 90 },
    ],
  },
  {
    id: 'viz',
    label: 'Visualization & BI',
    icon: <FiBarChart2 />,
    color: '#10b981',
    skills: [
      { name: 'Matplotlib & Seaborn', icon: <FiPieChart color="#34d399" />, level: 88 },
      { name: 'Plotly', icon: <SiPlotly color="#3f4f75" />, level: 86 },
      { name: 'Streamlit', icon: <SiStreamlit color="#ff4b4b" />, level: 90 },
      { name: 'Power BI & DAX', icon: <FiBarChart2 color="#f2c811" />, level: 85 },
      { name: 'Excel Reporting', icon: <FiFileText color="#217346" />, level: 86 },
    ],
  },
  {
    id: 'tools',
    label: 'Databases & Tools',
    icon: <FiDatabase />,
    color: '#f59e0b',
    skills: [
      { name: 'SQLite & PostgreSQL', icon: <SiPostgresql color="#4169e1" />, level: 86 },
      { name: 'SQLite', icon: <SiSqlite color="#003b57" />, level: 85 },
      { name: 'FastAPI', icon: <SiFastapi color="#009688" />, level: 84 },
      { name: 'Git & GitHub', icon: <SiGit color="#f05032" />, level: 86 },
      { name: 'GitHub', icon: <SiGithub color="#ffffff" />, level: 85 },
      { name: 'Jupyter', icon: <SiJupyter color="#f37626" />, level: 92 },
      { name: 'Pytest', icon: <SiPytest color="#0a9edc" />, level: 80 },
    ],
  },
]

const SkillBar = ({ name, icon, level, color, inView }) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg">{icon}</span>
          <span className="text-sm font-medium text-slate-300">{name}</span>
        </div>
        <span className="text-xs font-mono" style={{ color }}>{level}%</span>
      </div>
      <div className="skill-bar">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
          style={{ background: `linear-gradient(90deg, ${color}99, ${color})` }}
        />
      </div>
    </div>
  )
}

const Skills = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [activeTab, setActiveTab] = useState('programming')

  const active = categories.find((c) => c.id === activeTab)

  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-center text-primary font-mono text-sm mb-2 tracking-widest uppercase">What I Know</p>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Core tools across data engineering, machine learning, statistical forecasting, and BI dashboards
          </p>
        </motion.div>

        {/* Tab switcher */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === cat.id
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white glass-card hover:border-white/15'
              }`}
              style={
                activeTab === cat.id
                  ? { background: `${cat.color}22`, border: `1px solid ${cat.color}55`, color: cat.color }
                  : {}
              }
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left — Skill bars */}
          <motion.div
            className="glass-card p-8 space-y-6"
            key={activeTab}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg"
                style={{ background: `${active.color}22`, color: active.color }}>
                {active.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">{active.label}</h3>
                <p className="text-slate-500 text-xs">{active.skills.length} skills &amp; tools</p>
              </div>
            </div>
            <div className="space-y-5">
              {active.skills.map((skill) => (
                <SkillBar key={skill.name} {...skill} color={active.color} inView={inView} />
              ))}
            </div>
          </motion.div>

          {/* Right — All skill cards overview */}
          <div className="grid sm:grid-cols-2 gap-4">
            {categories.map((cat, ci) => (
              <motion.div
                key={cat.id}
                className={`glass-card-hover p-5 cursor-pointer ${
                  ci === categories.length - 1 ? 'sm:col-span-2' : ''
                }`}
                onClick={() => setActiveTab(cat.id)}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + ci * 0.1 }}
                style={activeTab === cat.id ? {
                  background: `${cat.color}11`,
                  borderColor: `${cat.color}44`,
                } : {}}
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl mb-3"
                  style={{ background: `${cat.color}22`, color: cat.color }}>
                  {cat.icon}
                </div>
                <h4 className="font-semibold text-white text-sm mb-2">{cat.label}</h4>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((s) => (
                    <span key={s.name} className="text-xs text-slate-400 bg-white/5 px-2 py-0.5 rounded-md">
                      {s.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
