import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUp, ChevronRight, Menu, X, MapPin, CalendarDays, Sparkles, Phone, MessageCircle, Navigation2, Clock } from 'lucide-react'
import { brand, images, boutiqueDirectionsUrl } from './data/siteConfig'
import BoutiqueMap from './components/BoutiqueMap'
import Hero from './components/Hero'
import './App.css'

const PHONE = '07947445659'
const WHATSAPP_NUMBER = '917947445659'
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Indira+Nagar+1st+Stage+Bangalore'

const OPENING_HOURS = 'Mon - Sat: 10:30 AM - 8:30 PM | Sun: 11:30 AM - 8:30 PM'

const ANNOUNCEMENT_MESSAGES = [
  'VISIT THE SAMPRADAYA SHOP',
  'WOMEN\'S COUTURE, HANDCRAFTED WITH TRADITION',
  'VIDEO SHOPPING AVAILABLE',
  'FREE SHIPPING ON SELECT ORDERS',
  'NEW COLLECTIONS ARRIVING',
  'BOOK YOUR APPOINTMENT TODAY',
]

function AnnouncementStrip() {
  const [paused, setPaused] = useState(false)
  const items = [...ANNOUNCEMENT_MESSAGES, ...ANNOUNCEMENT_MESSAGES].map((msg, i) => (
    <span key={i} className="announcement-item">
      {msg}
      {i < ANNOUNCEMENT_MESSAGES.length * 2 - 1 && <span className="announcement-separator">✦</span>}
    </span>
  ))
  return (
    <div
      className="announcement-strip"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="announcement-track" style={{ animationPlayState: paused ? 'paused' : 'running' }}>
        {items}
      </div>
    </div>
  )
}

function FloatingContact() {
  return (
    <div className="floating-contact" aria-label="Quick contact options">
      <a
        className="floating-btn floating-btn-location"
        href={MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Find us on Google Maps"
        title="Find us on Google Maps"
      >
        <Navigation2 size={24} aria-hidden="true" />
      </a>
      <a
        className="floating-btn floating-btn-call"
        href={`tel:${PHONE}`}
        aria-label="Call us"
        title="Call us"
      >
        <Phone size={24} aria-hidden="true" />
      </a>
      <a
        className="floating-btn floating-btn-whatsapp"
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Sampradaya%2C%20I%20would%20like%20to%20know%20more%20about%20your%20collections`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={24} aria-hidden="true" />
      </a>
    </div>
  )
}

const sareeCollections = [
  { title: 'Silk Sarees', image: images.collections.sarees[0] },
  { title: 'Banarasi Sarees', image: images.collections.sarees[1] },
  { title: 'Gadwal Sarees', image: images.collections.sarees[2] },
  { title: 'Silk Kota Sarees', image: images.collections.sarees[3] },
  { title: 'Tussar Sarees', image: images.collections.sarees[4] },
  { title: 'Handloom Sarees', image: images.collections.sarees[5] },
  { title: 'Crepe and Georgette Sarees', image: images.collections.sarees[6] },
  { title: 'Bridal Sarees', image: images.collections.sarees[7] },
]

const ethnicCollections = [
  { title: 'Lehengas', image: images.collections.ethnic[0] },
  { title: 'Anarkalis', image: images.collections.ethnic[1] },
  { title: 'Designer Suits', image: images.collections.ethnic[2] },
  { title: 'Long Gowns', image: images.collections.ethnic[3] },
  { title: 'Kurtas', image: images.collections.ethnic[4] },
  { title: 'Kurta Sets', image: images.collections.ethnic[5] },
  { title: 'Dress Fabrics', image: images.collections.ethnic[6] },
]

const testimonialData = [
  {heading:'A Beautiful Experience',text:'Genuine customer testimonial will appear here.',name:'Priya Sharma'},
  {heading:'Craftsmanship We Appreciate',text:"A genuine review about the boutique's tailoring, embroidery and attention to detail will appear here.",name:'Ananya Rao'},
  {heading:'Elegance in Every Detail',text:'A genuine review about the saree collection, personalized service and overall shopping experience will appear here.',name:'Sneha Kulkarni'},
]

const boutiqueSlides=['interior','display','details']
const boutiqueTrackSlides=[
  {src:images.boutique.details,alt:'Boutique details'},
  {src:images.boutique.interior,alt:'Boutique interior'},
  {src:images.boutique.display,alt:'Boutique display'},
  {src:images.boutique.details,alt:'Boutique details'},
  {src:images.boutique.interior,alt:'Boutique interior'},
]
const craftTrackSlides=[
  {src:images.craftsmanship[3],alt:'Blouse craftsmanship'},
  {src:images.craftsmanship[0],alt:'Hand embroidery'},
  {src:images.craftsmanship[1],alt:'Saree kuchu work'},
  {src:images.craftsmanship[2],alt:'Zari work'},
  {src:images.craftsmanship[3],alt:'Blouse craftsmanship'},
  {src:images.craftsmanship[0],alt:'Hand embroidery'},
]

function ImageFrame({ src, alt, className = '', aspect = 'portrait' }) {
  const [error, setError] = useState(false)
  if (error || !src) return <div className={`image-placeholder ${aspect} ${className}`} role="img" aria-label={alt}><div className="placeholder-ornament"/><span>{alt}</span><small>PHOTOGRAPH PLACEHOLDER</small></div>
  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => { console.error(`Image failed to load: ${src}`); setError(true) }} />
}

function WhatsAppLink({children,className=''}) {
  const text=encodeURIComponent(`Hello Sampradaya Women's Couture, I would like to enquire about your collections.`)
  return <a className={className} href={`https://wa.me/?text=${text}`} target="_blank" rel="noreferrer">{children}</a>
}

function Logo({shouldReduceMotion}) {
  return (
    <motion.a
      className="brand"
      href="#home"
      aria-label={`${brand.name}, home`}
      initial={shouldReduceMotion ? undefined : { opacity: 0, y: -12, scale: 0.92 }}
      animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      transition={shouldReduceMotion ? undefined : { duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <img
        src={images.logo}
        alt={brand.name}
        className="brand-logo"
      />
    </motion.a>
  )
}

function App() {
  const [menuOpen,setMenuOpen]=useState(false)
  const [scrolled,setScrolled]=useState(false)
  const [showBackToTop,setShowBackToTop]=useState(false)
  const [formStatus,setFormStatus]=useState('')
  const [activeSection,setActiveSection]=useState('home')
  const [boutiqueIndex,setBoutiqueIndex]=useState(1)
  const isResetting=useRef(false)
  const boutiquePaused=useRef(false)
  const shouldReduceMotion=useReducedMotion()
  const [craftIndex,setCraftIndex]=useState(1)
  const craftResetting=useRef(false)
  const craftPaused=useRef(false)
  const menuRef=useRef(null)

  useEffect(()=>{
    const onScroll=()=>{
      setScrolled(window.scrollY>80)
      setShowBackToTop(window.scrollY>400)
    }
    onScroll()
    window.addEventListener('scroll',onScroll,{passive:true})
    return()=>window.removeEventListener('scroll',onScroll)
  },[])

  useEffect(()=>{
    if(menuOpen){
      document.body.style.overflow='hidden'
      document.body.style.touchAction='none'
    }else{
      document.body.style.overflow=''
      document.body.style.touchAction=''
    }
    return()=>{
      document.body.style.overflow=''
      document.body.style.touchAction=''
    }
  },[menuOpen])

  useEffect(()=>{
    const handleKeyDown=(e)=>{
      if(e.key==='Escape' && menuOpen){
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown',handleKeyDown)
    return()=>window.removeEventListener('keydown',handleKeyDown)
  },[menuOpen])

  useEffect(()=>{const timer=window.setInterval(()=>{if(!boutiquePaused.current)setBoutiqueIndex(c=>c+1)},4000);return()=>window.clearInterval(timer)},[])
  useEffect(()=>{
    if(boutiqueIndex===4){
      isResetting.current=true
      setTimeout(()=>{setBoutiqueIndex(1);isResetting.current=false},800)
    }else if(boutiqueIndex===0){
      isResetting.current=true
      setTimeout(()=>{setBoutiqueIndex(3);isResetting.current=false},800)
    }
  },[boutiqueIndex])
  useEffect(()=>{const timer=window.setInterval(()=>{if(!craftPaused.current)setCraftIndex(c=>c+1)},4000);return()=>window.clearInterval(timer)},[])
  useEffect(()=>{
    if(craftIndex===5){
      craftResetting.current=true
      setTimeout(()=>{setCraftIndex(1);craftResetting.current=false},800)
    }else if(craftIndex===0){
      craftResetting.current=true
      setTimeout(()=>{setCraftIndex(4);craftResetting.current=false},800)
    }
  },[craftIndex])
  useEffect(()=>{const sections=[...document.querySelectorAll('main section[id]')];const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.isIntersecting&&setActiveSection(entry.target.id)),{rootMargin:'-35% 0px -55%',threshold:0});sections.forEach(s=>observer.observe(s));return()=>observer.disconnect()},[])

  const navItems=[['Home','home'],['Our Story','story'],['Collections','collections'],['Craftsmanship','craftsmanship'],['Contact','contact']]

  const handleMenuToggle=()=>{
    setMenuOpen(prev=>!prev)
  }

  const closeMenu=()=>{
    setMenuOpen(false)
  }

  return <>
    <div className="site-header-wrapper">
      <AnnouncementStrip />
      <header className={`site-header ${scrolled?'scrolled':''} ${menuOpen?'menu-open':''}`} ref={menuRef}>
        <Logo shouldReduceMotion={shouldReduceMotion} />
        <nav className={menuOpen?'open':''} aria-label="Main navigation">
          {navItems.map(([label,id])=><a key={id} href={`#${id}`} className={activeSection===id?'active':''} onClick={closeMenu}>{label}</a>)}
          <a className="nav-enquire" href="#contact" onClick={closeMenu}>Enquire Now</a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen?'Close menu':'Open menu'}
          aria-expanded={menuOpen}
          onClick={handleMenuToggle}
        >
          {menuOpen?<X size={24}/>:<Menu size={24}/>}
        </button>
      </header>
    </div>

    {menuOpen && (
      <motion.div
        className="menu-backdrop"
        initial={{opacity:0}}
        animate={{opacity:1}}
        exit={{opacity:0}}
        transition={{duration:0.2}}
        onClick={closeMenu}
        aria-hidden="true"
      />
    )}

    <main>
      <Hero />

      <section id="story" className="story section">
        <motion.div className="story-image" initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true}}><ImageFrame src={images.about} alt="About Sampradaya" aspect="tall"/></motion.div>
        <motion.div className="story-copy" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
          <p className="section-kicker">OUR STORY</p><h2>A Legacy of Elegance,<br/>A Passion for Tradition.</h2><div className="gold-line"/>
          <p>At Sampradaya Women's Couture, tradition and contemporary style come together in a carefully curated world of Indian fashion. Discover handloom sarees, expressive ethnic wear and refined occasion pieces chosen for their beauty and character.</p>
          <p>Every creation reflects our belief in quality, intricate detailing and a personalized experience. From the first selection to custom tailoring, we help each woman find a look that feels distinctly her own.</p>
          <a className="text-link" href="#collections">Discover our collections <ChevronRight size={16}/></a>
        </motion.div>
      </section>

      <section id="collections" className="collections section">
        <div className="section-heading"><p className="section-kicker">CURATED COLLECTIONS</p><h2>Draped in Tradition.<br/>Defined by Elegance.</h2></div>
        <div className="collection-grid saree-grid">
          {sareeCollections.map((item, index) => (
            <motion.article className="collection-card" key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (index % 4) * 0.07 }}>
              <div className="collection-image-wrapper">
                <ImageFrame src={item.image} alt={item.title} aspect="card" />
              </div>
              <div className="collection-label"><span>{item.title}</span><ChevronRight/></div>
            </motion.article>
          ))}
        </div>
        <div className="ethnic-heading"><p className="section-kicker">ETHNIC & DESIGNER WEAR</p><h3>Expressions of Modern Grace</h3></div>
        <div className="ethnic-grid">
          {ethnicCollections.map((item, index) => (
            <motion.article className="collection-card ethnic-card" key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="collection-image-wrapper">
                <ImageFrame src={item.image} alt={item.title} aspect="card" />
              </div>
              <div className="collection-label"><span>{item.title}</span><ChevronRight/></div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="tailoring" className="tailoring section">
        <div className="tailoring-overlay" />
        <motion.img
          className="tailoring-bg"
          src="/images/tailoring/bespoke-bg.png"
          alt="Bespoke tailoring studio"
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1, transition: { duration: 2, ease: [0.22, 1, 0.36, 1] } }}
          viewport={{ once: true, amount: 0.1 }}
        />
        <motion.div
          className="tailoring-copy"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }}
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.p
            className="section-kicker eyebrow-group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0, ease: [0.22, 1, 0.36, 1] } }}
            viewport={{ once: true, amount: 0.1 }}
          >
            <span className="gold-line" />
            BESPOKE CREATIONS
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] } }}
            viewport={{ once: true, amount: 0.1 }}
          >
            <span className="nowrap">Tailored to Your Style.</span><br />
            <span className="nowrap gold-italic">Crafted with Care.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] } }}
            viewport={{ once: true, amount: 0.1 }}
          >
            Thoughtful tailoring transforms a beautiful garment into a deeply personal expression. Our services combine careful measurement, refined finishing and attention to every detail.
          </motion.p>
          <div className="service-list">
            {['Custom Blouse Stitching','Personalized Outfit Stitching','Alterations','Custom Design Consultation'].map((service, i) => (
              <motion.div
                key={service}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.65 + i * 0.1, ease: [0.22, 1, 0.36, 1] } }}
                viewport={{ once: true, amount: 0.1 }}
              >
                <Sparkles size={16} /><span>{service}</span>
              </motion.div>
            ))}
          </div>
          <motion.div
            className="button-wrapper"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 1.1, ease: [0.22, 1, 0.36, 1] } }}
            viewport={{ once: true, amount: 0.1 }}
          >
            <a className="button button-burgundy" href="#contact">Create Your Custom Look</a>
            <a className="button-link" href="#contact">Enquire on WhatsApp</a>
          </motion.div>
        </motion.div>
      </section>

      <section id="craftsmanship" className="craftsmanship section">
        <motion.div className="craftsmanship-image" initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
          <div className="craft-carousel-visual" onMouseEnter={()=>{craftPaused.current=true}} onMouseLeave={()=>{craftPaused.current=false}}>
            <div className="craft-viewport">
              <motion.div
                className="craft-track"
                animate={{x:`${-craftIndex*100}%`}}
                transition={{duration:craftResetting.current||shouldReduceMotion?0:0.8,ease:'easeInOut'}}
              >
                {craftTrackSlides.map((slide,index)=>(<div key={index} className="craft-slide"><ImageFrame src={slide.src} alt={slide.alt} aspect="craft-slide"/></div>))}
              </motion.div>
            </div>
            <button className="craft-arrow prev" type="button" aria-label="Previous slide" onClick={()=>{if(!craftResetting.current)setCraftIndex(c=>c-1)}}><ArrowLeft/></button>
            <button className="craft-arrow next" type="button" aria-label="Next slide" onClick={()=>{if(!craftResetting.current)setCraftIndex(c=>c+1)}}><ArrowRight/></button>
            <div className="craft-dots" aria-label="Craft slides">{['hand-embroidery','saree-kuchu','zari-work','blouse-work'].map((_,index)=><button key={index} type="button" className={(craftIndex===index+1?'active':'')} aria-label={`Show slide ${index+1}`} onClick={()=>setCraftIndex(index+1)}/>)}</div>
          </div>
        </motion.div>
        <div className="craftsmanship-copy"><p className="section-kicker">THE ART OF DETAIL</p><h2>Every Detail Tells a Story.</h2><p>Intricate techniques and patient craftsmanship give each garment its character. Discover the artistry preserved in every stitch, border and finishing touch.</p>
          <div className="craft-lines">{['Intricate Hand Embroidery','Saree Kuchu Work','Zari Detailing','Traditional Finishing','Fine Blouse Work'].map((item,index)=><div key={item}><span>0{index+1}</span><strong>{item}</strong></div>)}</div>
        </div>
      </section>

      <section id="bridal" className="bridal section">
        <div className="bridal-copy"><p className="section-kicker">BRIDAL & OCCASIONS</p><h2>Made for Moments<br/>That Last Forever.</h2><p>Bridal sarees, wedding outfits, festive wear and carefully considered occasion collections for celebrations that become cherished memories.</p><a className="button button-light" href="#contact">Enquire About Bridal Designs</a></div>
        <div className="bridal-image">
          <div className="bridal-image-frame">
            <ImageFrame src={images.bridal.occasionWear} alt="Bridal and occasion wear" aspect="bridal"/>
          </div>
        </div>
      </section>

      <section className="testimonials section">
        <div className="section-heading"><p className="section-kicker">CUSTOMER STORIES</p><h2>Stories Woven with Trust.</h2></div>
        <div className="testimonial-grid">{testimonialData.map((testimonial,index)=><article className="testimonial-card" key={testimonial.name}><ImageFrame src={images.testimonials[index]} alt={`Customer photograph ${index+1}`} aspect="testimonial" index={index}/><h3 className="testimonial-heading">{testimonial.heading}</h3><p className="quote-mark">“</p><p className="testimonial-text">{testimonial.text}</p><strong className="customer-name">{testimonial.name}</strong></article>)}</div>
      </section>

      <section id="contact" className="contact section">
        <div className="boutique-info"><p className="section-kicker">VISIT OUR BOUTIQUE</p><h2>Your Journey to Timeless<br/>Elegance Begins Here.</h2><h3>{brand.name}</h3><p className="address"><MapPin size={18}/> {brand.address}</p>
          <div className="boutique-actions"><a className="button button-burgundy" href={boutiqueDirectionsUrl} target="_blank" rel="noreferrer">Get Directions</a><WhatsAppLink className="button button-outline-burgundy">WhatsApp Enquiry</WhatsAppLink></div>
        </div>
        <div className="boutique-visual" onMouseEnter={()=>{boutiquePaused.current=true}} onMouseLeave={()=>{boutiquePaused.current=false}}>
          <div className="boutique-viewport">
            <motion.div
              className="boutique-track"
              animate={{x:`${-boutiqueIndex*20}%`}}
              transition={{duration:isResetting.current||shouldReduceMotion?0:0.8,ease:'easeInOut'}}
            >
              {boutiqueTrackSlides.map((slide,index)=>(
                <div key={index} className="boutique-slide">
                  <ImageFrame src={slide.src} alt={slide.alt} aspect="boutique-slide" index={index}/>
                </div>
              ))}
            </motion.div>
          </div>
          <button className="boutique-arrow prev" type="button" aria-label="Previous slide" onClick={()=>{if(!isResetting.current)setBoutiqueIndex(c=>c-1)}}><ArrowLeft/></button>
          <button className="boutique-arrow next" type="button" aria-label="Next slide" onClick={()=>{if(!isResetting.current)setBoutiqueIndex(c=>c+1)}}><ArrowRight/></button>
          <div className="boutique-dots" aria-label="Boutique slides">{boutiqueSlides.map((_,index)=><button key={index} type="button" className={((boutiqueIndex-1+3)%3)===index?'active':''} aria-label={`Show slide ${index+1}`} onClick={()=>setBoutiqueIndex(index+1)}/>)}</div>
        </div>
      </section>

      <section className="appointment">
        <div><p className="section-kicker">PERSONAL APPOINTMENT</p><h2>Let Us Create Something Special.</h2></div>
        <form onSubmit={event=>{event.preventDefault();if(!event.currentTarget.checkValidity()){event.currentTarget.reportValidity();return}const data=new FormData(event.currentTarget);const message=encodeURIComponent(`Hello Sampradaya, I would like to enquire.\nName: ${data.get('name')}\nInterest: ${data.get('interest')}\nDate preference: ${data.get('date')||'Flexible'}\nMessage: ${data.get('message')||'No additional message'}`);window.open(`https://wa.me/?text=${message}`,'_blank','noopener,noreferrer');setFormStatus('WhatsApp has opened with your enquiry details. Send the message to complete your enquiry.')}}>
          <label>Name<input name="name" required placeholder="Your name"/></label><label>Phone<input name="phone" type="tel" required placeholder="Your phone number"/></label>
          <label>Interested in<select name="interest" required defaultValue=""><option value="" disabled>Select a collection or service</option><option>Sarees</option><option>Ethnic Wear</option><option>Bridal</option><option>Custom Tailoring</option><option>Alterations</option><option>Bespoke Consultation</option></select></label>
          <label>Preferred date<input name="date" type="date"/></label><label className="full">Message<textarea name="message" placeholder="Tell us what you are looking for"/></label>
          <button className="button button-burgundy" type="submit"><CalendarDays size={17}/> Request Appointment</button>{formStatus&&<p className="form-status" role="status">{formStatus}</p>}
        </form>
      </section>
    </main>

    <footer>
      <div className="footer-main">
        <div className="footer-brand">
          <div className="brand-mark footer-mark"><span>S</span><b>SAMPRADAYA</b><small>WOMEN'S COUTURE</small></div>
          <p>A curated world of Indian handloom, sarees, ethnic wear and bespoke couture from Indiranagar, Bengaluru.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <a href="#story">Our Story</a>
          <a href="#collections">Collections</a>
          <a href="#tailoring">Custom Tailoring</a>
        </div>
        <div>
          <h3>Collections</h3>
          <a href="#collections">Silk Sarees</a>
          <a href="#collections">Bridal Wear</a>
          <a href="#collections">Ethnic Wear</a>
          <a href="#collections">Designer Suits</a>
        </div>
        <div className="footer-visit">
          <h3>Visit</h3>
          <p>{brand.address}</p>
          <div className="footer-hours">
            <Clock size={20} aria-hidden="true" />
            <span>{OPENING_HOURS}</span>
          </div>
          <a href="#contact">Enquire Now</a>
          <BoutiqueMap className="footer-map"/>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        <div className="footer-social">
          <a href={brand.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="footer-social-btn">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          </a>
          <a href={brand.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="footer-social-btn">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </a>
        </div>
      </div>
    </footer>
    <FloatingContact />
    {showBackToTop && <button className="back-to-top" type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp /></button>}
  </>
}

export default App
