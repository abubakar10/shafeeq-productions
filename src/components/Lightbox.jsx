import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import './Lightbox.css'

const Lightbox = ({ image, closeLightbox }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        closeLightbox()
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [closeLightbox])

  return (
    <AnimatePresence>
      <motion.div
        className="lightbox-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={closeLightbox}
      >
        <motion.div
          className="lightbox-content"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="lightbox-close" onClick={closeLightbox}>
            <FiX size={28} />
          </button>
          {image?.image ? (
            <img src={image.image} alt={image.title} className="lightbox-image" />
          ) : (
            <div className="lightbox-placeholder">
              <p>{image?.title || 'Image'}</p>
              <p className="placeholder-note">Replace with your actual image</p>
            </div>
          )}
          {image?.title && (
            <div className="lightbox-info">
              <h3>{image.title}</h3>
              {image.category && (
                <span className="lightbox-category">{image.category}</span>
              )}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default Lightbox

