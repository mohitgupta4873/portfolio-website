import { FaLinkedin, FaGithub, FaEnvelope, FaHeart } from 'react-icons/fa'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <h3>Mohit Gupta</h3>
          <p>B.Tech Chemical Engineering | AI & Entrepreneurship Enthusiast</p>
          <div className="footer-social">
            <a
              href="https://www.linkedin.com/in/mohit-gupta-8607a026b/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/mohitgupta4873"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
            >
              <FaGithub />
            </a>
            <a
              href="mailto:mohitgupta4873@gmail.com"
              className="footer-social-link"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            Made with <FaHeart className="heart-icon" /> by Mohit Gupta
          </p>
          <p className="footer-id">22CH10040 | IIT Kharagpur | 📧 mohitgupta4873@gmail.com | 📞 +917004378584</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

