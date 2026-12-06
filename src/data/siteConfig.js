export const brand = {
  name: "Sampradaya Women's Couture",
  shortName: 'Sampradaya',
  address: 'Building No. 505/2 (Above Fabric Spa), Binnamangala, CMH Road, Indiranagar 1st Stage, Bengaluru, Karnataka – 560038',
  instagram: 'https://www.instagram.com/sampradayawomenscouture/',
  facebook: 'https://www.facebook.com/sampradayacouture/',
}

export const images = {
  logo: "/images/logo/sampradaya-logo.png",

  hero: {
    boutique: "/images/hero/hero-1-boutique.png",
    navyLehenga: "/images/hero/hero-2-navy-lehenga.png",
    silkSaree: "/images/hero/hero-3-silk-saree.png",
    kurtaSet: "/images/hero/hero-4-kurta-set.png",
  },

  about: "/images/about/about-sampradaya.png",

  tailoring: null,
  craftsmanship: [
    "/images/craftsmanship/hand-embroidery.png",
    "/images/craftsmanship/saree-kuchu.png",
    "/images/craftsmanship/zari-work.png",
    "/images/craftsmanship/blouse-work.png",
  ],
  bridal: {
    occasionWear: "/images/bridal/bridal-occasion-wear.png",
  },

  boutique: {
    interior: "/images/boutique/boutique-interior.png",
    display: "/images/boutique/boutique-display.png",
    details: "/images/boutique/boutique-details.png",
  },

  collections: {
    sarees: [
      "/images/collections/silk-sarees.png",
      "/images/collections/banarasi-sarees.png",
      "/images/collections/gadwal-sarees.png",
      "/images/collections/silk-kota-sarees.png",
      "/images/collections/tussar-sarees.png",
      "/images/collections/handloom-sarees.png",
      "/images/collections/crepe-georgette-sarees.png",
      "/images/collections/bridal-sarees.png",
    ],
    ethnic: [
      "/images/ethnic-wear/lehengas.png",
      "/images/ethnic-wear/anarkalis.png",
      "/images/ethnic-wear/designer-suits.png",
      "/images/ethnic-wear/long-gowns.png",
      "/images/ethnic-wear/kurtas.png",
      "/images/ethnic-wear/kurta-sets.png",
      "/images/ethnic-wear/dress-fabrics.png",
    ],
  },

  gallery: [
    "/images/gallery/gallery-ban arasi-saree.png",
    "/images/gallery/gallery-bridal-lehenga.png",
    "/images/gallery/gallery-custom-design.png",
    "/images/gallery/gallery-designer-blouse.png",
    "/images/gallery/gallery-hand-embroidery.png",
    "/images/gallery/gallery-kurta-set.png",
    "/images/gallery/gallery-silk-saree.png",
    "/images/gallery/gallery-zari-work.png",
  ],

  testimonials: [
    "/images/testimonials/testimonial-1.png",
    "/images/testimonials/testimonial-2.png",
    "/images/testimonials/testimonial-3.png",
  ],
}

export const boutiqueCoords = [12.9786591, 77.6440987]

export const boutiqueDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(brand.address)}`
