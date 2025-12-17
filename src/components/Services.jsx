import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { FiCamera, FiHeart, FiBriefcase, FiVideo } from 'react-icons/fi'
import './Services.css'

const Services = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  const services = [
    {
      icon: FiHeart,
      title: 'Wedding Photography',
      description:
        'Capture your special day with beautiful, timeless wedding photography. From ceremonies to receptions, I document every precious moment.',
    },
    {
      icon: FiCamera,
      title: 'Portrait Photography',
      description:
        'Professional portrait sessions for individuals, families, and couples. Create stunning images that reflect your personality and style.',
    },
    {
      icon: FiBriefcase,
      title: 'Commercial Photography',
      description:
        'High-quality commercial photography for businesses, products, and brands. Professional images that elevate your marketing materials.',
    },
    {
      icon: FiVideo,
      title: 'Event Photography',
      description:
        'Comprehensive event coverage for corporate events, concerts, parties, and special occasions. Professional documentation of your events.',
    },
  ]

  return (
    <section id="services" className="services section" ref={ref}>
      <div className="container">
        <motion.div
          className="services-header"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Services</h2>
          <p className="section-subtitle">
            Professional photography services tailored to your needs
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="service-card"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="service-icon">
                <service.icon size={50} />
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services

