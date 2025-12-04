import { Link } from 'react-router-dom'
import './FeaturedProjects.css'

const FeaturedProjects = () => {
  const featuredProjects = [
    {
      id: 1,
      title: 'E-Commerce Website',
      description: 'A full-stack e-commerce solution with modern design and smooth user experience.',
      technologies: ['React', 'Node.js', 'MongoDB'],
      icon: 'fas fa-laptop-code'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A responsive task management application with real-time updates and collaboration features.',
      technologies: ['Vue.js', 'Express', 'Socket.io'],
      icon: 'fas fa-mobile-alt'
    },
    {
      id: 3,
      title: 'Data Visualization Dashboard',
      description: 'Interactive dashboard for data analysis with beautiful charts and real-time updates.',
      technologies: ['D3.js', 'Python', 'Flask'],
      icon: 'fas fa-chart-line'
    }
  ]

  return (
    <section className="featured-projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {featuredProjects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <i className={project.icon}></i>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Link to="/projects" className="btn btn-outline">View All Projects</Link>
        </div>
      </div>
    </section>
  )
}

export default FeaturedProjects