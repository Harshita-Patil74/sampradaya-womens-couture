import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const SLIDE_DURATION = 2000

const slides = [
  {
    image: '/images/hero/hero-1-boutique.png',
    eyebrow: "SAMPRADAYA WOMEN'S COUTURE",
    line1: "Where Tradition",
    line2: "Meets Elegance.",
    text: "Step into a world of sarees, lehengas and festive wear, curated with love and crafted with care.",
    objectPosition: 'center center',
  },
  {
    image: '/images/hero/hero-2-navy-lehenga.png',
    eyebrow: "BRIDAL LEHENGAS",
    line1: "Royal Blue,",
    line2: "Woven in Silver.",
    text: "Hand-embroidered lehengas designed to make your wedding day unforgettable.",
    objectPosition: 'center center',
  },
  {
    image: '/images/hero/hero-3-silk-saree.png',
    eyebrow: "THE SAREE EDIT",
    line1: "Woven in Silk,",
    line2: "Worn with Grace.",
    text: "Handwoven Kanjivaram and festive silk sarees with rich zari borders, made for weddings, festivals and every moment worth dressing for.",
    objectPosition: '65% center',
  },
  {
    image: '/images/hero/hero-4-kurta-set.png',
    eyebrow: "FAMILY & FESTIVE",
    line1: "Celebrate",
    line2: "Together.",
    text: "Festive kurta sets and occasion wear for every member of the family.",
    objectPosition: 'center center',
  },
]

export default function Hero() {
  const [index, setIndex] = useState(0)
  const reducedMotion = useReducedMotion()
  const timerRef = useRef(null)

  const total = slides.length
  const slide = slides[index]

  const next = () => setIndex((i) => (i + 1) % total)
  const prev = () => setIndex((i) => (i - 1 + total) % total)
  const goTo = (i) => setIndex(i)

  const clearTimer = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
  }

  const startTimer = () => {
    if (reducedMotion) return
    clearTimer()
    timerRef.current = window.setInterval(next, SLIDE_DURATION)
  }

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        clearTimer()
      } else {
        startTimer()
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)
    startTimer()
    return () => {
      clearTimer()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [index, reducedMotion])

  useEffect(() => {
    slides.forEach((s) => {
      const img = new Image()
      img.src = s.image
    })
  }, [])

  const handleBarClick = (i) => {
    goTo(i)
    startTimer()
  }

  const handleArrowClick = (fn) => {
    fn()
    startTimer()
  }

  return (
    <section id="home" className="hero"
      role="region"
      aria-label="Hero carousel"
      style={{ '--slide-duration': `${SLIDE_DURATION / 1000}s` }}
    >
      {/* Layer 0: Image Slider with AnimatePresence */}
      <div className="hero-image-slider" role="img" aria-label="Hero background images">
        <AnimatePresence mode="sync">
          <motion.img
            key={index}
            src={slide.image}
            alt=""
            className="hero-slider-img"
            style={{ objectPosition: slide.objectPosition }}
            initial={{ opacity: 0, scale: reducedMotion ? 1 : 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.7, ease: 'easeOut' },
              scale: { duration: reducedMotion ? 0.01 : 2.4, ease: 'easeOut' },
            }}
          />
        </AnimatePresence>
      </div>

      {/* Layer 1: black gradient overlay */}
      <div className="hero-overlay" />

      {/* Layer 2: text content */}
      <div className="hero-content">
        <AnimatePresence mode="wait">
          <motion.div
            className="hero-text"
            key={index}
            role="status"
            aria-live="off"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.p
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, delay: 0, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.span
                className="gold-line"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                exit={{ scaleX: 0 }}
                style={{ transformOrigin: 'left' }}
                transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              />
              {slide.eyebrow}
            </motion.p>

            <motion.div className="hero-heading-wrap">
              <motion.div
                className="hero-heading-mask"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.h1
                  className="hero-heading-line"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '-110%' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  {slide.line1}
                </motion.h1>
              </motion.div>
              <motion.div
                className="hero-heading-mask"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.h1
                  className="hero-heading-line hero-heading-line-gold"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '-110%' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  {slide.line2}
                </motion.h1>
              </motion.div>
            </motion.div>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {slide.text}
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              <a className="button button-primary" href="#collections">
                EXPLORE COLLECTIONS
              </a>
              <a className="button-link" href="#contact">
                Enquire on WhatsApp
                <motion.span
                  className="arrow-icon"
                  initial={{ x: 0 }}
                  animate={{ x: 4 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  {' →'}
                </motion.span>
              </a>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Layer 5: slider controls */}
      <div className="hero-controls">
        <div className="hero-progress-bars" role="tablist" aria-label="Slide progress">
          {slides.map((_, i) => (
            <motion.button
              key={i}
              className={`hero-progress-bar ${i === index ? 'active' : ''} ${i < index ? 'finished' : ''}`}
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => handleBarClick(i)}
              initial={{ width: i === index ? '100%' : i < index ? '100%' : '0%' }}
              animate={{ width: i === index ? '100%' : i < index ? '100%' : '0%' }}
              transition={{ duration: i === index ? SLIDE_DURATION / 1000 : 0.3, ease: i === index ? 'linear' : 'easeOut' }}
              style={{ width: i === index ? '100%' : i < index ? '100%' : '0%' }}
            />
          ))}
        </div>
        <div className="hero-arrows">
          <button className="hero-arrow prev" type="button" aria-label="Previous slide" onClick={() => handleArrowClick(prev)}>
            <ArrowLeft size={16} />
          </button>
          <button className="hero-arrow next" type="button" aria-label="Next slide" onClick={() => handleArrowClick(next)}>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}