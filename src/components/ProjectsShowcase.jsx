import { useState } from 'react'
import ProjectsFilter from './ProjectsFilter'

const ProjectsShowcase = () => {
  const [filter, setFilter] = useState('all')
  
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A modern e-commerce website with shopping cart, payment integration, and admin dashboard.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      category: 'web',
      icon: 'fas fa-shopping-cart'
    },
    {
      id: 2,
      title: 'Task Management System',
      description: 'Collaborative task management application with real-time updates and team collaboration features.',
      technologies: ['Vue.js', 'Express', 'Socket.io', 'PostgreSQL'],
      category: 'web',
      icon: 'fas fa-tasks'
    },
    {
      id: 3,
      title: 'Data Dashboard',
      description: 'Interactive dashboard for data analysis with beautiful charts and real-time updates.',
      technologies: ['D3.js', 'Python', 'Flask'],
      category: 'web',
      icon: 'fas fa-chart-bar'
    }
  ]

  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.category === filter)

  return (
    <>
      <ProjectsFilter onFilterChange={setFilter} />
      <section className="projects-showcase" style={{ padding: 'var(--spacing-3xl) 0' }}>
        <div className="container">
          <div className="projects-grid" style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
            gap: 'var(--spacing-xl)' 
          }}>
            {filteredProjects.map(project => (
              <div key={project.id} className="project-card" style={{
                background: 'var(--card-bg)',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--border-color)',
                overflow: 'hidden'
              }}>
                <div style={{ 
                  height: '200px', 
                  background: 'var(--bg-tertiary)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center' 
                }}>
                  <i className={project.icon} style={{ fontSize: '3rem', color: 'var(--accent-primary)' }}></i>
                </div>
                <div style={{ padding: 'var(--spacing-xl)' }}>
                  <h3 style={{ color: 'var(--text-primary)', marginBottom: 'var(--spacing-md)' }}>
                    {project.title}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)' }}>
                    {project.description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-sm)' }}>
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="tech-tag" style={{
                        background: 'var(--bg-tertiary)',
                        color: 'var(--accent-primary)',
                        padding: 'var(--spacing-xs) var(--spacing-md)',
                        borderRadius: 'var(--radius-md)',
                        fontSize: 'var(--font-size-sm)'
                      }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default ProjectsShowcase