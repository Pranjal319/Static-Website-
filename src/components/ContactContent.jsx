import { useState } from 'react'
import useNotification from '../hooks/useNotification'
import Notification from './Notification'
import './ContactContent.css'

const ContactContent = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const { notification, showNotification, hideNotification } = useNotification()

  const contactMethods = [
    {
      icon: 'fas fa-envelope',
      title: 'Email',
      detail: 'your.email@example.com'
    },
    {
      icon: 'fas fa-phone',
      title: 'Phone',
      detail: '+1 (555) 123-4567'
    },
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Location',
      detail: 'Your City, Country'
    }
  ]

  const socialLinks = [
    { icon: 'fab fa-github', name: 'GitHub', url: '#' },
    { icon: 'fab fa-linkedin', name: 'LinkedIn', url: '#' },
    { icon: 'fab fa-twitter', name: 'Twitter', url: '#' }
  ]

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      showNotification('Please fill in all fields.', 'error')
      return
    }

    if (!formData.email.includes('@')) {
      showNotification('Please enter a valid email address.', 'error')
      return
    }

    setIsLoading(true)
    showNotification('Sending message...', 'info')
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      showNotification('Message sent successfully! I\'ll get back to you soon.', 'success')
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 2000)
  }

  return (
    <section className="contact-content">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <h2>Let's Connect</h2>
            <p>
              I'm always interested in hearing about new projects and opportunities. 
              Whether you're a company looking to hire, or you're a fellow developer 
              wanting to collaborate, I'd love to hear from you.
            </p>
            
            <div className="contact-methods">
              {contactMethods.map((method, index) => (
                <div key={index} className="contact-method">
                  <div className="contact-icon">
                    <i className={method.icon}></i>
                  </div>
                  <div className="contact-details">
                    <h3>{method.title}</h3>
                    <p>{method.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="social-section">
              <h3>Follow Me</h3>
              <div className="social-links-large">
                {socialLinks.map((link, index) => (
                  <a key={index} href={link.url} className="social-link" aria-label={link.name}>
                    <i className={link.icon}></i>
                    <span>{link.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="contact-form-section">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h2>Send Message</h2>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary" disabled={isLoading}>
                {isLoading ? (
                  <><i className="fas fa-spinner fa-spin"></i> Sending...</>
                ) : (
                  <>Send Message <i className="fas fa-paper-plane"></i></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
      {notification && (
        <Notification 
          message={notification.message} 
          type={notification.type} 
          onClose={hideNotification} 
        />
      )}
    </section>
  )
}

export default ContactContent