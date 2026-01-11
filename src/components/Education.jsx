import { FaGraduationCap } from 'react-icons/fa'
import './Education.css'

const Education = () => {
  const educationData = [
    {
      year: '2026',
      degree: 'B.Tech (Hons.) in Chemical Engineering',
      institute: 'IIT Kharagpur',
      specialization: 'Micro Specialization in AI & Applications, Entrepreneurship & Innovation',
    },
    {
      year: '2022',
      degree: 'AISSE (CBSE)',
      institute: 'Chinmaya Vidyalaya, Bokaro',
      marks: 'Percentage: 94.6',
    },
    {
      year: '2020',
      degree: 'AISSCE (CBSE)',
      institute: 'DAV Sawang',
      marks: 'Percentage: 97.2',
    },
  ]

  return (
    <section id="education" className="education">
      <div className="section-header">
        <h2 className="section-title">
          <FaGraduationCap className="section-icon" />
          Education
        </h2>
        <p className="section-subtitle">My academic journey</p>
      </div>
      <div className="education-timeline">
        {educationData.map((edu, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-content">
              <div className="timeline-year">{edu.year}</div>
              <h3 className="timeline-degree">{edu.degree}</h3>
              <p className="timeline-institute">{edu.institute}</p>
              {edu.specialization && (
                <p className="timeline-specialization">{edu.specialization}</p>
              )}
              {edu.marks && (
                <p className="timeline-marks">{edu.marks}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Education

