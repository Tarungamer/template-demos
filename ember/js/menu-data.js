/* Ember menu and opening hours.
   Edit this one file to change every dish, price and opening time on the site. */

// Currency for prices: "USD", "INR", "EUR", "GBP", "AUD", ...
const CURRENCY = "USD";

// Opening hours, Sunday (0) to Saturday (6). Use null for a closed day.
// Times are 24-hour "HH:MM". The booking page offers tables in this window,
// up to LAST_BOOKING_MINUTES before closing.
const HOURS = [
  { day: "Sunday",    open: "11:00", close: "21:00" },
  { day: "Monday",    open: null,    close: null },
  { day: "Tuesday",   open: "12:00", close: "22:00" },
  { day: "Wednesday", open: "12:00", close: "22:00" },
  { day: "Thursday",  open: "12:00", close: "22:00" },
  { day: "Friday",    open: "12:00", close: "23:00" },
  { day: "Saturday",  open: "11:00", close: "23:00" }
];
const SLOT_MINUTES = 30;          // gap between booking times
const LAST_BOOKING_MINUTES = 90;  // last table this long before closing
const MAX_PARTY = 10;             // larger groups are asked to call

// Menu sections, in the order they appear.
const CATEGORIES = [
  { id: "starters", name: "To start",  note: "Small plates to share" },
  { id: "mains",    name: "Mains",     note: "From the wood-fired grill and oven" },
  { id: "desserts", name: "Desserts",  note: "Made in house every morning" },
  { id: "drinks",   name: "Drinks",    note: "Coffee, house sodas and spritzes" }
];

// tags: "v" vegetarian, "vg" vegan, "gf" gluten-free, "hot" spicy.
// featured: true shows the dish on the home page.
const MENU = [
  { id: "burrata", cat: "starters", name: "Burrata & heirloom tomatoes", price: 14, img: "images/dish-burrata.svg",
    desc: "Creamy burrata, sun-ripe tomatoes, basil oil and toasted seeds.", tags: ["v", "gf"], featured: true },
  { id: "soup", cat: "starters", name: "Roast pumpkin soup", price: 9, img: "images/dish-soup.svg",
    desc: "Velvety pumpkin, chilli seeds and warm sourdough on the side.", tags: ["vg"] },
  { id: "salmon", cat: "mains", name: "Seared salmon", price: 26, img: "images/dish-fish.svg",
    desc: "Crisp-skin salmon, charred greens, lemon and caper butter.", tags: ["gf"], featured: true },
  { id: "tagliatelle", cat: "mains", name: "Hand-cut tagliatelle", price: 19, img: "images/dish-pasta.svg",
    desc: "Fresh egg pasta, slow tomato sugo, basil and aged parmesan.", tags: ["v"], featured: true },
  { id: "steak", cat: "mains", name: "Ember-grilled steak", price: 34, img: "images/dish-steak.svg",
    desc: "300 g sirloin over oak, roast potatoes and green peppercorn sauce.", tags: ["gf"], featured: true },
  { id: "pizza", cat: "mains", name: "Margherita, wood-fired", price: 16, img: "images/dish-pizza.svg",
    desc: "48-hour dough, San Marzano tomato, fior di latte and basil.", tags: ["v"] },
  { id: "curry", cat: "mains", name: "Smoky chickpea curry", price: 18, img: "images/dish-curry.svg",
    desc: "Coconut and tomato curry, fragrant rice and charred flatbread.", tags: ["vg", "hot"], featured: true },
  { id: "cake", cat: "desserts", name: "Dark chocolate torte", price: 10, img: "images/dish-dessert.svg",
    desc: "Rich, fudgy torte with berries and crème fraîche.", tags: ["v", "gf"], featured: true },
  { id: "latte", cat: "drinks", name: "Latte & butter croissant", price: 7, img: "images/dish-coffee.svg",
    desc: "Single-origin espresso with steamed milk, plus a fresh croissant.", tags: ["v"] },
  { id: "spritz", cat: "drinks", name: "Blood orange spritz", price: 8, img: "images/dish-drink.svg",
    desc: "Blood orange, rosemary, lemon and sparkling water. Alcohol-free.", tags: ["vg", "gf"] }
];
