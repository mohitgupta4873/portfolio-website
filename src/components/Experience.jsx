import { FaBriefcase, FaRocket } from 'react-icons/fa'
import './Experience.css'

const Experience = () => {
  const experiences = [
    {
      type: 'internship',
      title: 'Software Engineering Intern',
      company: 'Spectatr.ai',
      period: 'May 2025 - Jul 2025',
      objective: 'Developed backend services and advanced RAG-based pipelines to enable real-time Q&A and optimised video analytics workflows',
      achievements: [
        'Built robust FastAPI backend with LangChain & OpenAI APIs, enabling real-time document query answering for scalable enterprise use',
        'Achieved 21% response accuracy gain with modular RAG system using Chroma vector store and prompt templating, improving quality',
        'Optimised video pipeline, reducing runtime by 67% for camera view detection, significantly improving processing speed and efficiency',
        'Refactored core pipeline to support real-time video streams, transitioning from offline full-video processing to instant result generation',
      ],
    },
    {
      type: 'internship',
      title: 'Research Intern',
      company: 'Cambridge Judge Business School',
      period: 'May 2024 - Oct 2024',
      objective: 'Applied econometric modeling to examine how socio-economic factors influence buyer dependency in Egyptian micro-enterprises',
      achievements: [
        'Constructed data pipelines (cleaning, feature engineering and scaling) on 1400+ records using Python (Pandas, NumPy, Scikit-learn)',
        'Implemented multinomial logistic and ordered regression models (Statsmodels) to assess socio-economic drivers of buyer dependency',
        'Developed visual dashboards, probability simulations (Matplotlib, Seaborn) to communicate findings & align with field survey results',
      ],
    },
    {
      type: 'entrepreneurship',
      title: 'Tech Lead',
      company: 'BulkEase | www.thebulkease.in',
      period: 'Jan 2025 - Present',
      objective: 'Led tech development at BulkEase, creating scalable web app, backend automation and pricing systems to enhance efficiency and profitability',
      achievements: [
        'Developed 2 full-stack web apps (thebulkease.in, delivery.thebulkease.in) using Next.js, Prisma and Supabase, serving 1000+ customers',
        'Introduced a backend dynamic pricing engine, also increasing order profitability by 15% while maintaining competitive market pricing',
        'Architected a secure RBAC based system for admin and sales panels, streamlining operations across sales, treasury, and delivery teams',
        'Devised a delivery management backend enabling real-time tracking, undelivered orders recovery, and automation of daily workflows',
      ],
    },
  ]

  return (
    <section id="experience" className="experience">
      <div className="section-header">
        <h2 className="section-title">
          <FaBriefcase className="section-icon" />
          Experience
        </h2>
        <p className="section-subtitle">My professional journey</p>
      </div>
      <div className="experience-grid">
        {experiences.map((exp, index) => (
          <div key={index} className="experience-card">
            <div className="card-header">
              <div className="card-icon">
                {exp.type === 'entrepreneurship' ? <FaRocket /> : <FaBriefcase />}
              </div>
              <div className="card-title-section">
                <h3 className="card-title">{exp.title}</h3>
                <p className="card-company">{exp.company}</p>
                <span className="card-period">{exp.period}</span>
              </div>
            </div>
            <div className="card-content">
              <p className="card-objective">
                <strong>Objective:</strong> {exp.objective}
              </p>
              <ul className="card-achievements">
                {exp.achievements.map((achievement, idx) => (
                  <li key={idx}>{achievement}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience



