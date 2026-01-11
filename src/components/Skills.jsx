import { FaCode, FaTools, FaCloud } from 'react-icons/fa'
import './Skills.css'

const Skills = () => {
  const skills = {
    languages: ['C++', 'Python', 'C', 'HTML', 'CSS', 'JavaScript', 'SQL'],
    frameworks: [
      'React.js',
      'Node.js',
      'Express.js',
      'Next.js',
      'NumPy',
      'Pandas',
      'Matplotlib',
      'MongoDB',
      'MySQL',
      'LangChain',
      'LangGraph',
    ],
    tools: [
      'Git',
      'GitHub',
      'Visual Studio Code',
      'Google Colaboratory',
      'Jupyter Notebook',
      'Google Cloud Platform (GCP)',
      'Vercel',
      'Postman',
    ],
  }

  return (
    <section id="skills" className="skills">
      <div className="section-header">
        <h2 className="section-title">
          <FaCode className="section-icon" />
          Skills & Expertise
        </h2>
        <p className="section-subtitle">Technologies I work with</p>
      </div>
      <div className="skills-container">
        <div className="skill-category">
          <div className="category-header">
            <FaCode className="category-icon" />
            <h3>Programming Languages</h3>
          </div>
          <div className="skill-tags">
            {skills.languages.map((skill, index) => (
              <span key={index} className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="skill-category">
          <div className="category-header">
            <FaTools className="category-icon" />
            <h3>Frameworks & Libraries</h3>
          </div>
          <div className="skill-tags">
            {skills.frameworks.map((skill, index) => (
              <span key={index} className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="skill-category">
          <div className="category-header">
            <FaCloud className="category-icon" />
            <h3>Software & Tools</h3>
          </div>
          <div className="skill-tags">
            {skills.tools.map((skill, index) => (
              <span key={index} className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills



