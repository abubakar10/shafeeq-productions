import { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { FiImage } from 'react-icons/fi'
import './Portfolio.css'

const Portfolio = ({ openLightbox }) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const [activeFilter, setActiveFilter] = useState('all')

  const categories = ['all', 'wedding', 'portrait', 'commercial', 'events']

  // Portfolio items with demo images from Unsplash
  const portfolioItems = [
    { 
      id: 1, 
      category: 'wedding', 
      title: 'Wedding Ceremony', 
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop&q=80'
    },
    { 
      id: 2, 
      category: 'portrait', 
      title: 'Portrait Session', 
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop&q=80'
    },
    { 
      id: 3, 
      category: 'commercial', 
      title: 'Commercial Shoot', 
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop&q=80'
    },
    { 
      id: 4, 
      category: 'events', 
      title: 'Corporate Event', 
      image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&h=600&fit=crop&q=80'
    },
    { 
      id: 5, 
      category: 'wedding', 
      title: 'Wedding Reception', 
      image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&h=600&fit=crop&q=80'
    },
    { 
      id: 6, 
      category: 'portrait', 
      title: 'Family Portrait', 
      image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&h=600&fit=crop&q=80'
    },
    { 
      id: 7, 
      category: 'commercial', 
      title: 'Product Photography', 
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop&q=80'
    },
    { 
      id: 8, 
      category: 'events', 
      title: 'Concert Photography', 
      image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop&q=80'
    },
    { 
      id: 9, 
      category: 'wedding', 
      title: 'Engagement Session', 
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=600&fit=crop&q=80'
    },
    { 
      id: 10, 
      category: 'portrait', 
      title: 'Professional Headshot', 
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&h=600&fit=crop&q=80'
    },
    { 
      id: 11, 
      category: 'commercial', 
      title: 'Brand Campaign', 
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop&q=80'
    },
    { 
      id: 12, 
      category: 'events', 
      title: 'Birthday Celebration', 
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop&q=80'
    },
  ]

  const filteredItems =
    activeFilter === 'all'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter)

  return (
    <section id="portfolio" className="portfolio section" ref={ref}>
      <div className="container">
        <motion.div
          className="portfolio-header"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Portfolio</h2>
          <p className="section-subtitle">
            Explore my latest work across different photography styles and projects
          </p>
        </motion.div>

        <motion.div
          className="portfolio-filters"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
              onClick={() => setActiveFilter(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>{category.charAt(0).toUpperCase() + category.slice(1)}</span>
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          className="portfolio-grid"
          layout
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              className="portfolio-item"
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => openLightbox(item)}
            >
              <div className="portfolio-image">
                {item.image ? (
                  <img src={item.image} alt={item.title} />
                ) : (
                  <div className="image-placeholder">
                    <FiImage size={60} />
                    <p>{item.title}</p>
                  </div>
                )}
                <div className="portfolio-overlay">
                  <div className="portfolio-info">
                    <h3>{item.title}</h3>
                    <span className="portfolio-category">{item.category}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Portfolio

