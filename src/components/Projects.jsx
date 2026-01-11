import { FaCode, FaDatabase, FaRobot } from 'react-icons/fa'
import './Projects.css'

const Projects = () => {
  const projects = [
    {
      title: 'Recruitment Automation AI Agent',
      period: 'Jul 2025 - Aug 2025',
      type: 'ai',
      objective: 'Designed & deployed a full stack AI recruitment system automating sourcing, screening, interview scheduling, enhancing efficiency',
      achievements: [
        'Developed backend orchestration using LangGraph, FastAPI, and Google APIs for job posting, CV parsing, and automated shortlisting',
        'Assembled an interactive frontend dashboard with Next.js, Tailwind CSS for recruiters to manage JDs, candidates & interview outcomes',
        'Integrated third-party APIs (LinkedIn, Gmail, Forms and Drive) achieving ~80% workflow automation significantly reducing time-to-hire',
        'Implemented robust error handling, logging, and validation to ensure reliability, scalability, and maintainable production ready code',
      ],
      tech: ['LangGraph', 'FastAPI', 'Next.js', 'Tailwind CSS', 'Google APIs'],
    },
    {
      title: 'Supermarket Management System',
      period: 'Jun 2024 - Aug 2024',
      type: 'fullstack',
      objective: 'Developed & implemented a role-based supermarket system (MERN stack) to streamline billing workflows & inventory management',
      achievements: [
        'Programmed a secure multi-role platform (Clerk) with session auth & structured workflows using Node.js, Express, MongoDB, Passport',
        'Streamlined retail operations by integrating Clerk billing with invoices, auto-updated inventory and hierarchical control mechanisms',
        'Delivered item-wise revenue analytics through MongoDB pipelines and interactive dashboards, enabling actionable business insights',
      ],
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Passport'],
    },
    {
      title: 'Student Database Management System',
      period: 'Dec 2024 - Jan 2024',
      type: 'database',
      objective: 'Engineered & managed a robust database management system to ensure efficient, reliable & scalable handling of student data',
      achievements: [
        'Constructed SQLite + Python system with automated commit/rollback ensuring ACID compliance, transaction safety & data consistency',
        'Enhanced performance through indexing and schema normalization, reducing query time significantly and improving system scalability',
        'Embedded features like REGEXP-based searches & UUID record IDs to ensure integrity, prevent duplication & enable greater flexibility',
      ],
      tech: ['Python', 'SQLite', 'Database Design'],
    },
  ]

  const getIcon = (type) => {
    switch (type) {
      case 'ai':
        return <FaRobot />
      case 'database':
        return <FaDatabase />
      default:
        return <FaCode />
    }
  }

  return (
    <section id="projects" className="projects">
      <div className="section-header">
        <h2 className="section-title">
          <FaCode className="section-icon" />
          Projects
        </h2>
        <p className="section-subtitle">Some of my notable work</p>
      </div>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-header">
              <div className="project-icon">{getIcon(project.type)}</div>
              <div className="project-title-section">
                <h3 className="project-title">{project.title}</h3>
                <span className="project-period">{project.period}</span>
              </div>
            </div>
            <div className="project-content">
              <p className="project-objective">
                <strong>Objective:</strong> {project.objective}
              </p>
              <ul className="project-achievements">
                {project.achievements.map((achievement, idx) => (
                  <li key={idx}>{achievement}</li>
                ))}
              </ul>
              <div className="project-tech">
                {project.tech.map((tech, idx) => (
                  <span key={idx} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects



