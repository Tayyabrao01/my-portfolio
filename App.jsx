import { useState, useEffect, useRef } from 'react'
import './index.css'
import emailjs from '@emailjs/browser'
import weatherImg from './weather.jpg';  
import businessImg from './business.jpg';  
import tayyabImg from './tayyab.png';  
import passwordImg from './passowrd.png';  
import tabsImg from './tabs.jpg';  
import notesImg from './notes.jpg';  
import rollImg from './roll.jpg';  




function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const heroVideoRef = useRef(null)

  useEffect(() => {
    // Smooth scroll handler
    const handleSmoothScroll = (e) => {
      const href = e.target.getAttribute('href')
      if (href && href.startsWith('#')) {
        e.preventDefault()
        const target = document.querySelector(href)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
          setIsMenuOpen(false)
        }
      }
    }

    const links = document.querySelectorAll('a[href^="#"]')
    links.forEach(link => {
      link.addEventListener('click', handleSmoothScroll)
    })

    // Active section detection
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]')
      const scrollPosition = window.scrollY + 200

      sections.forEach(section => {
        const sectionTop = section.offsetTop
        const sectionHeight = section.clientHeight
        const sectionId = section.getAttribute('id')

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(sectionId)
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => {
      links.forEach(link => {
        link.removeEventListener('click', handleSmoothScroll)
      })
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Portfolio Projects Data
  // Add your GitHub project links here
  const projects = [
    {
      id: 1,
      title: "Project One",
      description: "Weather Web Application",
      image: weatherImg,
githubUrl: "https://tayyabrao01.github.io/Weather-app/",
      liveUrl: null, // Optional: Add live demo URL if available
      technologies: ["HTML","Bootstrap", "JavaScript", "CSS"]
    },
    {
      id: 2,
      title: "Project Two",
      description: "Business Website",
      image: businessImg,
githubUrl: "https://tayyabrao01.github.io/Taiga-Business/",
      liveUrl: null,
      technologies: ["React", "Node.js", "MongoDB"]
    },
    {
      id: 3,
      title: "Project Three",
      description: "Notes App",
      image: notesImg,
      githubUrl: "https://tayyabrao01.github.io/Magic-notes/", // Replace with your GitHub link
      liveUrl: null,
      technologies: ["HTML","Bootstrap", "JavaScript", "CSS"]
    },
    {
      id: 4,
      title: "Project Four",
      description: "Javascript Tabs",
      image: tabsImg,
      githubUrl: "https://tayyabrao01.github.io/Tabs/", // Replace with your GitHub link
      liveUrl: null,
      technologies: ["HTML", "CSS", "JavaScript"]
    },
    {
      id: 5,
      title: "Project Five",
      description: "Password Generator",
      image: passwordImg,
      githubUrl: "https://tayyabrao01.github.io/Password-generator/", // Replace with your GitHub link
      liveUrl: null,
      technologies: ["HTML", "CSS", "JavaScript"]
    },
    {
      id: 6,
      title: "Project Six",
      description: "Roll Dice Game",
      image: rollImg,
      githubUrl: "https://tayyabrao01.github.io/Roll-dice/", // Replace with your GitHub link
      liveUrl: null,
      technologies: ["HTML", "CSS", "JavaScript"]
    }
  ]

  // EmailJS will be initialized when sending the form

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    
    // EmailJS Configuration
    // ⚠️ IMPORTANT: Replace these with your actual EmailJS credentials
    // Get them from: https://dashboard.emailjs.com/
    const SERVICE_ID = 'YOUR_SERVICE_ID'        // e.g., 'service_abc123'
    const TEMPLATE_ID = 'YOUR_TEMPLATE_ID'     // e.g., 'template_xyz789'
    const PUBLIC_KEY = 'YOUR_PUBLIC_KEY'        // e.g., 'abcdefghijklmnop'
    
    // Check if credentials are still placeholders
    if (SERVICE_ID === 'YOUR_SERVICE_ID' || TEMPLATE_ID === 'YOUR_TEMPLATE_ID' || PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
      alert('⚠️ EmailJS is not configured yet!\n\nPlease:\n1. Set up EmailJS at https://www.emailjs.com/\n2. Get your Service ID, Template ID, and Public Key\n3. Update the credentials in src/App.jsx (lines 130-132)\n\nSee EMAILJS_SETUP.md for detailed instructions.\n\nFor now, you can contact me directly at: tayyabrasheed0121@gmail.com')
      return
    }
    
    // Show loading state
    const submitButton = e.target.querySelector('button[type="submit"]')
    const originalText = submitButton.textContent
    submitButton.textContent = 'Sending...'
    submitButton.disabled = true
    
    try {
      // Send email using EmailJS
      // The PUBLIC_KEY is passed as the 4th parameter
      const result = await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        e.target,
        PUBLIC_KEY
      )
      
      console.log('Email sent successfully:', result)
      
      // Success message
      alert('✅ Thank you for your message! I will get back to you soon.')
      e.target.reset()
    } catch (error) {
      // Error handling with more details
      console.error('Email sending failed:', error)
      
      let errorMessage = '❌ Sorry, there was an error sending your message.\n\n'
      
      if (error.text) {
        errorMessage += `Error: ${error.text}\n\n`
      }
      
      if (error.status === 400) {
        errorMessage += 'Please check your EmailJS template configuration.'
      } else if (error.status === 401) {
        errorMessage += 'Invalid Public Key. Please check your EmailJS Public Key.'
      } else if (error.status === 404) {
        errorMessage += 'Service or Template not found. Please check your Service ID and Template ID.'
      }
      
      errorMessage += '\n\nYou can contact me directly at: tayyabrasheed0121@gmail.com'
      
      alert(errorMessage)
    } finally {
      // Reset button state
      submitButton.textContent = originalText
      submitButton.disabled = false
    }
  }

  return (
    <>
      {/* Navigation */}
      <nav className="navbar">
        <div className="container">
          <div className="nav-brand">Tayyab's Coding</div>
          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li><a href="#home" className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}>Home</a></li>
            <li><a href="#about" className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}>About</a></li>
            <li><a href="#services" className={`nav-link ${activeSection === 'services' ? 'active' : ''}`}>Services</a></li>
            <li><a href="#portfolio" className={`nav-link ${activeSection === 'portfolio' ? 'active' : ''}`}>Portfolio</a></li>
            <li><a href="#contact" className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}>Contact</a></li>
          </ul>
          <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <video
          ref={heroVideoRef}
          className="hero-video"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/videos/video.mp4" type="video/mp4" />
          <source src="/videos/video.webm" type="video/webm" />
        </video>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Welcome to My Website</h1>
          <p className="hero-subtitle">Creating beautiful digital experiences</p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">Get Started</a>
            <a href="#portfolio" className="btn btn-secondary">View Work</a>
          </div>
        </div>
        <div className="hero-scroll">
          <span>Scroll Down</span>
          <div className="scroll-arrow"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <h3>Hello, I'm Tayyab</h3>
              <p>I'm a passionate developer and designer dedicated to creating exceptional digital experiences. With a focus on modern design and clean code, I bring ideas to life through innovative solutions.</p>
              <p>My expertise spans web development, user interface design, and creating responsive applications that work seamlessly across all devices.</p>
              <div className="skills">
                <span className="skill-tag">Web Development</span>
                <span className="skill-tag">UI/UX Design</span>
                <span className="skill-tag">Responsive Design</span>
                <span className="skill-tag">JavaScript</span>
                <span className="skill-tag">React</span>
                <span className="skill-tag">Bootstrap</span>
                <span className="skill-tag">CSS3</span>
                <span className="skill-tag">HTML5</span>
                <span className="skill-tag">GitHub</span>
              </div>
            </div>
            <div className="about-image">
              <div className="image-placeholder">
                <img src={tayyabImg} alt="Tayyab" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h2 className="section-title">Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">💻</div>
              <h3>Web Development</h3>
              <p>Custom website development with modern technologies and best practices for optimal performance.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🎨</div>
              <h3>UI/UX Design</h3>
              <p>Beautiful and intuitive user interfaces designed with user experience at the forefront.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">📱</div>
              <h3>Responsive Design</h3>
              <p>Mobile-first approach ensuring your website looks perfect on all devices and screen sizes.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🧩</div>
              <h3>Plugin Developement</h3>
              <p>A high-performance plugin engineered for maximum speed, efficiency, and an enhanced user experience.
</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🧑‍💻</div>
              <h3>Maintenance & Support</h3>
              <p>Ongoing support and maintenance to keep your website running smoothly and up-to-date.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🚀</div>
              <h3>Consulting</h3>
              <p>Expert advice on web technologies, design trends, and digital strategy for your business.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="portfolio">
        <div className="container">
          <h2 className="section-title">Portfolio</h2>
          <div className="portfolio-grid">
            {projects.map((project) => (
              <div key={project.id} className="portfolio-item">
               <div className="portfolio-image">
  {project.image ? (
    <img src={project.image} alt={project.title} />
  ) : (
    <div className="portfolio-placeholder"></div>
  )}
  <div className="portfolio-overlay">
    <h3>{project.title}</h3>
    <p>{project.description}</p>
    {project.technologies && project.technologies.length > 0 && (
      <div className="portfolio-tech">
        {project.technologies.map((tech, index) => (
          <span key={index} className="tech-tag">{tech}</span>
        ))}
      </div>
    )}

                    <div className="portfolio-links">
                      {project.liveUrl && (
                        <a 
                          href={project.liveUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="portfolio-link portfolio-link-live"
                        >
                          🌐 Live Demo
                        </a>
                      )}
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="portfolio-link portfolio-link-github"
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                        View on GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-content">
            <div className="contact-info">
              <h3>Let's work together</h3>
              <p>Have a project in mind? I'd love to hear about it. Send me a message and I'll respond as soon as possible.</p>
              <div className="contact-details">
                <div className="contact-item">
                  <span className="contact-icon">📧</span>
                  <div>
                    <h4>Email</h4>
                    <p><a href="mailto:tayyabrasheed0121@gmail.com">tayyabrasheed0121@gmail.com</a></p>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📱</span>
                  <div>
                    <h4>Phone</h4>
                    <p>+92-306-5655637</p>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📌</span>
                  <div>
                    <h4>Location</h4>
                    <p>New Iqbal Park Rd, Street 3 Fort Villas, Lahore</p>
                  </div>
                </div>
              </div>
              <div className="contact-map">
                <div className="map-container">
                  <iframe
                    src="https://www.google.com/maps?q=New+Iqbal+Park+Rd,+Street+3+Fort+Villas,+Lahore&output=embed&zoom=16"
                    width="100%"
                    height="250"
                    style={{ border: 0, borderRadius: '15px' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Tayyab's Location - New Iqbal Park Rd, Street 3 Fort Villas, Lahore"
                  ></iframe>
                </div>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleFormSubmit}>
              <div className="form-group">
                <input type="text" id="name" name="name" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" id="email" name="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <input type="text" id="subject" name="subject" placeholder="Subject" required />
              </div>
              <div className="form-group">
                <textarea id="message" name="message" rows="5" placeholder="Your Message" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <h3>Tayyab</h3>
              <p>Creating beautiful digital experiences</p>
            </div>
            <div className="footer-links">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#portfolio">Portfolio</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-social">
              <h4>Follow Me</h4>
              <div className="social-links">
                <a 
                  href="https://www.linkedin.com/in/tayyabrasheed001/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="social-link linkedin"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a 
                  href="https://www.instagram.com/tayyabrasheed_637/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="social-link instagram"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a 
                  href="https://www.facebook.com/tayyab.rasheed.835816" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="social-link facebook"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a 
                  href="https://wa.me/923065655637" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="social-link whatsapp"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.477-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.402 9.884-9.936 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Tayyab. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App


