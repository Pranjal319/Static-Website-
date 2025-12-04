import './Experience.css'

const Experience = () => {
  const experiences = [
    {
      period: '2023 - Present',
      title: 'Senior Frontend Developer',
      company: 'Tech Company Inc.',
      description: 'Leading frontend development projects, mentoring junior developers, and implementing modern web solutions using React and TypeScript.'
    },
    {
      period: '2021 - 2023',
      title: 'Full Stack Developer',
      company: 'Digital Agency',
      description: 'Developed and maintained web applications using various technologies including Node.js, React, and MongoDB.'
    },
    {
      period: '2019 - 2021',
      title: 'Junior Web Developer',
      company: 'StartUp Solutions',
      description: 'Started my professional journey building responsive websites and learning modern development practices.'
    },
    {
      period: '2017 - 2021',
      title: 'Bachelor\'s in Computer Science',
      company: 'University Name',
      description: 'Graduated with honors, focusing on software engineering and web development technologies.'
    }
  ]

  return (
    <section className="experience">
      <div className="container">
        <h2 className="section-title">Experience & Education</h2>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-date">{exp.period}</div>
              <div className="timeline-content">
                <h3>{exp.title}</h3>
                <h4>{exp.company}</h4>
                <p>{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience