/**
 * Image library. Every photo here is free stock photography from Pexels,
 * used as a stand in. None of them show Brew District; the footer says so.
 *
 * `cutout: true` marks transparent WebP cut outs made from photos shot on
 * a plain light background, so products can float on the page like the
 * reference design. Brand assets (logo) come from Brew District's listing.
 */

export const images = {
  'cut-iced-americano': {
    w: 735, h: 1494, widths: [320, 560, 735], cutout: true, illustrative: true,
    label: 'iced coffee', page: 'https://www.pexels.com/photo/16785688/',
  },
  'cut-spanish-latte': {
    w: 911, h: 1026, widths: [240, 480, 800, 911], cutout: true, illustrative: true,
    label: 'iced latte', page: 'https://www.pexels.com/photo/iced-latte-in-glass-11136849/',
  },
  'cut-matcha-latte': {
    w: 577, h: 815, widths: [240, 480, 577], cutout: true, illustrative: true,
    label: 'iced matcha', page: 'https://www.pexels.com/photo/a-glass-of-matcha-latte-8004562/',
  },
  'cut-matcha-tall': {
    w: 613, h: 973, widths: [240, 480, 613], cutout: true, illustrative: true,
    label: 'matcha in a cup', page: 'https://www.pexels.com/photo/18794176/',
  },
  'cut-cinnamon-bun': {
    w: 1000, h: 851, widths: [240, 480, 800, 1000], cutout: true, illustrative: true,
    label: 'cinnamon roll', page: 'https://www.pexels.com/photo/9443534/',
  },
  'cut-frappe': {
    w: 800, h: 935, widths: [240, 480, 800], cutout: true, illustrative: true,
    label: 'caramel frappe', page: 'https://www.pexels.com/photo/white-and-brown-caramel-frappe-on-clear-drinking-glass-214333/',
  },
}

export const srcSetFor = (name) => {
  const img = images[name]
  return img.widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(', ')
}

export const srcFor = (name, preferred = 1200) => {
  const img = images[name]
  const w = img.widths.reduce((best, cur) =>
    Math.abs(cur - preferred) < Math.abs(best - preferred) ? cur : best,
  )
  return `/images/${name}-${w}.webp`
}
