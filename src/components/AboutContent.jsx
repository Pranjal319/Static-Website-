import './AboutContent.css'

const AboutContent = () => {
  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '3+', label: 'Years Experience' },
    { number: '100+', label: 'Happy Clients' }
  ]

  return (
    <section className="about-content">
      <div className="container">
        <div className="about-grid">
          <div className="about-text">
            <h2>Hello! I'm Pranjal Rai</h2>
            <p>
              I'm a passionate full-stack developer with 3+ years of experience in creating 
              digital experiences that are not only functional but also beautiful and intuitive. 
              My journey in web development started with curiosity about how websites work, 
              and it has evolved into a love for creating solutions that make a difference.
            </p>
            <p>
              I specialize in modern web technologies and enjoy working on both frontend and 
              backend development. I believe in writing clean, efficient code and staying 
              up-to-date with the latest industry trends and best practices.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies, contributing 
              to open-source projects, or enjoying a good book with a cup of coffee.
            </p>
            <div className="about-stats">
              {stats.map((stat, index) => (
                <div key={index} className="stat">
                  <h3>{stat.number}</h3>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="about-image">
            <div className="image-placeholder">
              <i className="fas fa-user-tie"></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutContent