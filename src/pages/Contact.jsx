import PageHeader from '../components/PageHeader'
import ContactContent from '../components/ContactContent'
import Availability from '../components/Availability'

const Contact = () => {
  return (
    <>
      <PageHeader 
        title="Get In Touch"
        subtitle="Let's work together on your next project"
      />
      <ContactContent />
      <Availability />
    </>
  )
}

export default Contact