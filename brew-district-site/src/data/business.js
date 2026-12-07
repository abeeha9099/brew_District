/**
 * Verified business facts for Brew District.
 * Every value here comes from the research report (brew-district-research-report.md).
 * Anything that could not be verified is `null` and renders as a visible placeholder.
 */

const LAT = 32.1098975
const LNG = 74.1989723

export const business = {
  name: 'Brew District',
  tagline: "What's your brew?", // Instagram bio, @brew.district
  craftLine: "Great coffee isn't an accident. It's a craft.", // Instagram post, 27 Nov 2026
  signOff: 'Just your kind of Brew.', // Instagram post, 2 Dec 2026

  // Punjab Dept. of Tourist Services, registered restaurants list (row 799)
  address: {
    unit: 'D Block, 1st Floor',
    venue: 'Mall of Gujranwala',
    street: 'Main G.T. Road',
    city: 'Gujranwala',
    country: 'Pakistan',
  },

  // Instagram bio reads "08am - 01am". Days of the week are not stated.
  hours: {
    opens: '8:00 AM',
    closes: '1:00 AM',
    openMinutes: 8 * 60,
    closeMinutes: 1 * 60,
    display: '8 AM to 1 AM',
    source: 'Hours as listed on @brew.district. Days not specified.',
  },

  phone: null, // Not found in any public source
  email: null, // Not found in any public source

  geo: { lat: LAT, lng: LNG },

  links: {
    instagram: 'https://www.instagram.com/brew.district/',
    instagramHandle: '@brew.district',
    foodpanda: 'https://www.foodpanda.pk/restaurant/dacv/brew-district',
    googleMaps:
      'https://www.google.com/maps/place/Brew+District/@32.1098975,74.1963974,17z/data=!4m6!3m5!1s0x391f2b0742b62403:0x8dfd784a1d924824!8m2!3d32.1098975!4d74.1989723!16s%2Fg%2F11w_mln9y7',
    directions: `https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}`,
    mapEmbed: `https://maps.google.com/maps?q=${LAT},${LNG}&z=17&output=embed`,
  },
}

export const fullAddress = `${business.address.unit}, ${business.address.venue}, ${business.address.street}, ${business.address.city}`

/** Section anchors used by the navigation, in page order. */
export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'story', label: 'Our Story' },
  { id: 'experience', label: 'Experience' },
  { id: 'visit', label: 'Visit Us' },
]

/**
 * Community event, from the Instagram collaboration post with
 * The Social Chess Club (24 Nov 2026). The event date has passed.
 */
export const chessEvent = {
  title: 'Coffee & Chess: Gujranwala Edition',
  partner: 'The Social Chess Club',
  date: 'Sunday 29 November 2026',
  time: '5:30 to 9:30 PM',
  quote: 'No pressure, no pro level needed.',
  details: 'Casual games, mini challenges and networking.',
}

/** Breakfast offer, from the Instagram post of 18 Nov 2026. */
export const breakfastDeal = {
  window: '8 to 10 AM',
  offer: 'Any chicken sandwich and a coffee',
  price: 'Rs 2,000',
  note: 'As announced on Instagram, November 2026',
}
