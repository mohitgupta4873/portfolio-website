import { FaGraduationCap } from 'react-icons/fa'
import './Education.css'

const Education = () => {
  const educationData = [
    {
      year: '2026',
      degree: 'B.Tech (Hons.) in Chemical Engineering',
      institute: 'IIT Kharagpur',
      cgpa: '7.55 / 10',
      specialization: 'Micro Specialization in AI & Applications, Entrepreneurship & Innovation',
    },
    {
      year: '2022',
      degree: 'AISSE (CBSE)',
      institute: 'Chinmaya Vidyalaya, Bokaro',
      cgpa: '94.60%',
    },
    {
      year: '2020',
      degree: 'AISSCE (CBSE)',
      institute: 'DAV Sawang',
      cgpa: '97.20%',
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
              <p className="timeline-cgpa">
                <strong>CGPA/Marks:</strong> {edu.cgpa}
              </p>
              {edu.specialization && (
                <p className="timeline-specialization">{edu.specialization}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Education

