import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { FiAward, FiCamera, FiUsers } from 'react-icons/fi'
import './About.css'

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  const stats = [
    { icon: FiCamera, number: '500+', label: 'Projects Completed' },
    { icon: FiUsers, number: '200+', label: 'Happy Clients' },
    { icon: FiAward, number: '15+', label: 'Years Experience' },
  ]

  return (
    <section id="about" className="about section" ref={ref}>
      <div className="container">
        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="about-text">
            <motion.h2
              className="section-title"
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              About Me
            </motion.h2>
            <motion.div
              className="about-description"
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p>
                With over 15 years of experience in professional photography, I specialize in
                capturing authentic moments that tell compelling stories. My passion lies in
                creating timeless images that preserve life's most precious memories.
              </p>
              <p>
                From intimate weddings to grand commercial projects, I bring a unique artistic
                vision and technical expertise to every shoot. My approach combines classic
                techniques with modern innovation to deliver stunning results that exceed
                expectations.
              </p>
              <p>
                I believe that great photography is not just about taking pictures—it's about
                understanding light, composition, and emotion to create images that resonate
                deeply with viewers.
              </p>
            </motion.div>
          </div>

          <motion.div
            className="about-image"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <img 
              src="/images/IMG_3582.PNG" 
              alt="Professional Photographer" 
              className="about-photo"
            />
          </motion.div>
        </motion.div>

        <motion.div
          className="stats-grid"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="stat-card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
            >
              <stat.icon className="stat-icon" size={40} />
              <h3 className="stat-number">{stat.number}</h3>
              <p className="stat-label">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default About

