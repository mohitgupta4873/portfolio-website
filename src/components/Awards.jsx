import { FaTrophy, FaCode, FaMedal } from 'react-icons/fa'
import './Awards.css'

const Awards = () => {
  const awards = [
    {
      icon: <FaCode />,
      title: 'Competitive Programming',
      achievements: [
        'Peak rating of 1531 on Codeforces (handle: clapinator_1111)',
        'Peak rating of 2091 on LeetCode (handle: mohit4873)',
      ],
    },
    {
      icon: <FaTrophy />,
      title: 'Academic Excellence',
      achievements: [
        'Top 0.3% in JEE Mains (9.4L candidates)',
        'Top 3% in JEE Advanced (1.56L candidates)',
      ],
    },
    {
      icon: <FaMedal />,
      title: 'Other Achievements',
      achievements: [
        'Top 100 achievers from Patna region in Aryabhata Ganit Challenge (Mathematics) by CBSE',
      ],
    },
  ]

  const positions = [
    {
      title: 'Executive Head',
      organization: 'Institute Wellness Group | Technology Students\' Gymkhana',
      period: 'May 2024 - Apr 2025',
      description: 'Spearheaded institute-wide wellness initiatives, effectively leading diverse teams, events, and budgets to promote student health and wellbeing',
      achievements: [
        'Led a core team of 25+ student members & 35+ associate members, fostering collaboration & executing impactful wellness initiatives',
        'Organized multiple mental health awareness programs and support events, while strategically managing an annual budget of 1.3 lakh',
      ],
    },
  ]

  const extracurricular = [
    {
      category: 'Technology',
      items: [
        'Member of Data Analytics & Product Management Team, Azad Hall',
        'Winner, Business Game Case Study, E-Cell IIT Kharagpur',
      ],
    },
    {
      category: 'Social',
      items: [
        'NSS Volunteer (22–24), actively contributed to rural education by creating teaching materials, practical models for primary students',
      ],
    },
    {
      category: 'Sports',
      items: [
        'Finalist in annual Fresher\'s Badminton Tournament at IIT Kharagpur',
        'Represented school at district-level badminton competitions',
      ],
    },
  ]

  return (
    <section id="awards" className="awards">
      <div className="section-header">
        <h2 className="section-title">
          <FaTrophy className="section-icon" />
          Awards & Achievements
        </h2>
        <p className="section-subtitle">Recognition and accomplishments</p>
      </div>
      <div className="awards-container">
        <div className="awards-grid">
          {awards.map((award, index) => (
            <div key={index} className="award-card">
              <div className="award-icon">{award.icon}</div>
              <h3 className="award-title">{award.title}</h3>
              <ul className="award-list">
                {award.achievements.map((achievement, idx) => (
                  <li key={idx}>{achievement}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="positions-section">
          <h3 className="subsection-title">Positions of Responsibility</h3>
          {positions.map((pos, index) => (
            <div key={index} className="position-card">
              <div className="position-header">
                <h4 className="position-title">{pos.title}</h4>
                <span className="position-org">{pos.organization}</span>
                <span className="position-period">{pos.period}</span>
              </div>
              <p className="position-description">{pos.description}</p>
              <ul className="position-achievements">
                {pos.achievements.map((achievement, idx) => (
                  <li key={idx}>{achievement}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="extracurricular-section">
          <h3 className="subsection-title">Extra Curricular Activities</h3>
          <div className="extracurricular-grid">
            {extracurricular.map((item, index) => (
              <div key={index} className="extracurricular-card">
                <h4 className="extracurricular-category">{item.category}</h4>
                <ul className="extracurricular-list">
                  {item.items.map((activity, idx) => (
                    <li key={idx}>{activity}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Awards



