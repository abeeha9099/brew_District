/**
 * Full menu, as listed on Brew District's Snabb page (read 8 Dec 2026).
 * Snabb notes the restaurant has not confirmed the menu recently.
 * Foodpanda shows prices 25% higher for the same items, so in-store
 * prices must be confirmed with the café before launch.
 */

export const menu = [
  {
    id: 'bolds',
    name: 'The Bolds',
    blurb: 'Black coffee',
    items: [
      { name: 'Espresso', price: 396, note: 'Bold, concentrated shot with a smooth finish' },
      { name: 'Americano', price: 604, note: 'Espresso mellowed with water. Hot or iced' },
      { name: 'V60', price: 788, note: 'Hand brewed pour over' },
    ],
  },
  {
    id: 'classics',
    name: 'The Classics',
    blurb: 'Espresso & milk',
    items: [
      { name: 'Cortado', price: 660, note: 'Equal parts espresso and warm milk' },
      { name: 'Cafe Latte', price: 724, note: 'Espresso topped with milk. Hot or iced' },
      { name: 'Cappuccino', price: 724, note: 'Espresso, milk and a thick layer of foam' },
      { name: 'Flat White', price: 780, note: 'Extra shot of espresso for a richer cup' },
    ],
  },
  {
    id: 'lattes',
    name: 'The Lattes',
    blurb: 'Flavoured, hot or iced',
    items: [
      { name: 'Caramel Latte', price: 836 },
      { name: 'Vanilla Latte', price: 836 },
      { name: 'Toffee Nut Latte', price: 836 },
      { name: 'Salted Caramel Latte', price: 836 },
      { name: 'Mocha Latte', price: 876, note: 'Espresso, chocolate and steamed milk' },
      { name: 'Spanish Latte', price: 876, note: 'Whole milk sweetened with condensed milk' },
      { name: 'Cookies & Cream Latte', price: 876 },
      { name: 'Amber Spice Latte', price: 1156, note: 'Cardamom, cinnamon and honey' },
    ],
  },
  {
    id: 'frappes',
    name: 'The Frappes',
    blurb: 'Blended with ice cream',
    items: [
      { name: 'Caramel Frappe', price: 980 },
      { name: 'Vanilla Frappe', price: 980 },
      { name: 'Toffee Nut Frappe', price: 980 },
      { name: 'Salted Caramel Frappe', price: 980 },
      { name: 'Mocha Frappe', price: 1036, note: 'Dark chocolate' },
      { name: 'Cookies & Cream Frappe', price: 1036, note: 'With crushed cookies' },
      { name: 'Strawberry Frappe', price: 1036, note: 'Strawberry purée and ice cream' },
      { name: 'Blueberry Frappe', price: 1036, note: 'Blueberry purée and ice cream' },
      { name: 'Mango Frappe', price: 1036, note: 'Mango purée and ice cream' },
    ],
  },
  {
    id: 'chocolates',
    name: 'The Milk Chocolates',
    blurb: 'For the non coffee crowd',
    items: [
      { name: 'Whole Milk Chocolate', price: 708, note: 'Hot or iced' },
      { name: 'Vanilla Milk Chocolate', price: 796, note: 'Hot or iced' },
      { name: 'Caramel Milk Chocolate', price: 796, note: 'Hot or iced' },
      { name: 'Milk Chocolate Frappe', price: 1036 },
      { name: 'Vanilla Chocolate Frappe', price: 1116 },
      { name: 'Caramel Chocolate Frappe', price: 1116 },
    ],
  },
  {
    id: 'matchas',
    name: 'The Matchas',
    blurb: 'Ceremonial grade, hot or iced',
    items: [
      { name: 'Matcha Latte', price: 980, note: 'Ceremonial grade matcha and milk' },
      { name: 'Sweetened Matcha Latte', price: 1036, note: 'With sugar syrup' },
      { name: 'Blueberry Matcha Latte', price: 1036, note: 'With blueberry purée' },
      { name: 'Strawberry Matcha Latte', price: 1036, note: 'With strawberry purée' },
      { name: 'Mango Matcha Latte', price: 1036, note: 'With mango purée' },
      { name: 'Dirty Matcha Latte', price: 1068, note: 'With a double shot of espresso' },
    ],
  },
  {
    id: 'matcha-frappes',
    name: 'Matcha Frappes',
    blurb: 'Matcha, milk & ice cream',
    items: [
      { name: 'Matcha Frappe', price: 1116 },
      { name: 'Sweetened Matcha Frappe', price: 1236 },
      { name: 'Blueberry Matcha Frappe', price: 1276 },
      { name: 'Strawberry Matcha Frappe', price: 1276 },
      { name: 'Mango Matcha Frappe', price: 1276 },
      { name: 'Dirty Matcha Frappe', price: 1316, note: 'With espresso' },
    ],
  },
  {
    id: 'sparklers',
    name: 'The Sparklers',
    blurb: 'Fruit & sparkling water',
    items: [
      { name: 'Mango Sparkler', price: 780 },
      { name: 'Strawberry Sparkler', price: 780 },
      { name: 'Raspberry Sparkler', price: 780 },
      { name: 'Pomegranate Sparkler', price: 780 },
    ],
  },
  {
    id: 'desserts',
    name: 'The Desserts',
    blurb: 'From the counter',
    items: [
      { name: 'Chunky Brownie', price: 480, note: 'Fudgy, with chocolate chunks' },
      { name: 'Hazelnut Brownie', price: 560, note: 'House made hazelnut chocolate spread' },
      { name: 'Cinnamon Bun', price: 680, note: 'Baked fresh in house, cream cheese frosting' },
      { name: 'Lotus Crunch Blondie', price: 720, note: 'With a Lotus filling' },
      { name: 'Chocolate Fudge Cake', price: 720, note: 'Rich and layered' },
      { name: 'Almond Butter Croissant', price: 756, note: 'Filled with almond butter' },
      { name: 'Chocolate Croissant', price: 792, note: 'Filled with in house chocolate' },
      { name: 'Burnt Basque Cheesecake', price: 1020, note: 'House made chocolate or strawberry sauce' },
      { name: 'Brownie Basque Cheesecake', price: 1100, note: 'Brownie meets Basque cheesecake' },
    ],
  },
  {
    id: 'food',
    name: 'The Food',
    blurb: 'Sandwiches, served with chips',
    items: [
      { name: 'Peri Peri Chicken Sandwich', price: 1060, note: 'Toasted sourdough' },
      { name: 'Smoky BBQ Chicken Sandwich', price: 1060, note: 'Toasted sourdough' },
      { name: 'Focaccia Italian Sando', price: 1196, note: 'Fried chicken, mozzarella, pesto, marinara' },
    ],
  },
]

export const menuItemCount = menu.reduce((sum, c) => sum + c.items.length, 0)

export const matchaCount = menu
  .filter((c) => c.id === 'matchas' || c.id === 'matcha-frappes')
  .reduce((sum, c) => sum + c.items.length, 0)

export const formatPrice = (n) => `Rs ${n.toLocaleString('en-US')}`

/**
 * Four products shown in the hero and the signature menu band.
 * Names, prices and descriptions are from the Snabb menu; the photos are
 * illustrative stock cut-outs, not Brew District's own.
 */
export const featuredProducts = [
  {
    id: 'americano',
    name: 'Americano',
    serve: 'Hot or iced',
    category: 'bolds',
    price: 604,
    description: 'Espresso mellowed with water, served hot or iced.',
    image: 'cut-iced-americano',
    alt: 'A tall ribbed glass of iced black coffee',
  },
  {
    id: 'spanish-latte',
    name: 'Spanish Latte',
    serve: 'Hot or iced',
    category: 'lattes',
    price: 876,
    description: 'Espresso with whole milk, sweetened with condensed milk.',
    image: 'cut-spanish-latte',
    alt: 'An iced latte in a glass mug on a wooden saucer',
  },
  {
    id: 'matcha-latte',
    name: 'Matcha Latte',
    serve: 'Hot or iced',
    category: 'matchas',
    price: 980,
    description: 'Ceremonial grade matcha and milk.',
    image: 'cut-matcha-latte',
    alt: 'An iced matcha latte in a cut crystal glass',
  },
  {
    id: 'cinnamon-bun',
    name: 'Cinnamon Bun',
    serve: 'From the counter',
    category: 'desserts',
    price: 680,
    description: 'Baked fresh in house, with cream cheese frosting.',
    image: 'cut-cinnamon-bun',
    alt: 'A sugared cinnamon roll',
  },
]

export const marqueeItems = [
  'Espresso',
  'V60',
  'Cortado',
  'Flat White',
  'Spanish Latte',
  'Amber Spice Latte',
  'Matcha Latte',
  'Dirty Matcha',
  'Mango Sparkler',
  'Cinnamon Bun',
  'Burnt Basque Cheesecake',
  'Focaccia Italian Sando',
]
