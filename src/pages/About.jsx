import PageHeader from '../components/PageHeader'
import AboutContent from '../components/AboutContent'
import Experience from '../components/Experience'
import SkillsDetailed from '../components/SkillsDetailed'

const About = () => {
  return (
    <>
      <PageHeader 
        title="About Me"
        subtitle="Get to know me better"
      />
      <AboutContent />
      <Experience />
      <SkillsDetailed />
    </>
  )
}

export default About