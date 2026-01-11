import { FaDownload, FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa'
import './Hero.css'

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text">Mohit Gupta</span>
            </h1>
            <h2 className="hero-subtitle">
              B.Tech Chemical Engineering | AI & Entrepreneurship Enthusiast
            </h2>
            <p className="hero-description">
              I'm a passionate software engineer and researcher with expertise in full-stack development, 
              AI/ML, and building scalable solutions. Currently pursuing B.Tech at IIT Kharagpur with 
              specializations in Artificial Intelligence and Entrepreneurship.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                View My Work
              </a>
              <a 
                href="https://drive.google.com/file/d/1SAAsKowg6-_Wi3Y_CzXsq9B6y0bSowGo/view?usp=drive_link" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <FaDownload /> Resume
              </a>
            </div>
            <div className="hero-social">
              <a 
                href="https://www.linkedin.com/in/mohit-gupta-8607a026b/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link"
              >
                <FaLinkedin />
              </a>
              <a 
                href="https://github.com/mohitgupta4873" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link"
              >
                <FaGithub />
              </a>
              <a 
                href="mailto:mohitgupta4873@gmail.com" 
                className="social-link"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-avatar">
              <img 
                src="/images/profile-photo.png" 
                alt="Mohit Gupta" 
                className="profile-photo"
              />
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="scroll-arrow"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero

