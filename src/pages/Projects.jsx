import PageHeader from '../components/PageHeader'
import ProjectsFilter from '../components/ProjectsFilter'
import ProjectsShowcase from '../components/ProjectsShowcase'

const Projects = () => {
  return (
    <>
      <PageHeader 
        title="My Projects"
        subtitle="A showcase of my work and creative solutions"
      />
      <ProjectsFilter />
      <ProjectsShowcase />
    </>
  )
}

export default Projects