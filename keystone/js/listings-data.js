/* Your property listings. Edit, add or remove entries here.
   Every card, filter and property page reads from this list.
   status: "sale" or "rent". price: a number (rent is per month). */
window.LISTINGS = [
  { id: "maple-court", title: "Maple Court family home", area: "Northside", status: "sale", type: "House", price: 685000, beds: 4, baths: 3, sqft: 2450, img: "images/h2.svg",
    blurb: "A bright four-bedroom home on a quiet, tree-lined street, five minutes' walk from two schools and the park.",
    features: ["Open-plan kitchen and dining", "Private back garden", "Double garage", "Solar water heating", "Walk-in wardrobe", "Home office"] },
  { id: "harbour-view", title: "Harbour View modern villa", area: "Seafront", status: "sale", type: "Villa", price: 1250000, beds: 5, baths: 4, sqft: 3800, img: "images/h5.svg",
    blurb: "Floor-to-ceiling glass, a heated pool and an upstairs terrace that catches the sunset over the water.",
    features: ["Heated pool", "Roof terrace", "Smart home system", "Three-car garage", "Guest suite", "EV charger"] },
  { id: "linden-lofts", title: "Linden Lofts apartment", area: "City centre", status: "rent", type: "Apartment", price: 2400, beds: 2, baths: 2, sqft: 1100, img: "images/h3.svg",
    blurb: "A two-bedroom loft above a calm courtyard, close to the metro, cafes and the riverside walk.",
    features: ["Courtyard views", "Gym in building", "Secure parking", "Concierge", "Pet friendly", "Storage unit"] },
  { id: "brickworks", title: "The Brickworks townhouse", area: "Old Town", status: "sale", type: "Townhouse", price: 540000, beds: 3, baths: 2, sqft: 1750, img: "images/h4.svg",
    blurb: "A restored brick townhouse with original beams, a sunny courtyard and space for a growing family.",
    features: ["Restored brickwork", "Courtyard garden", "New roof (2025)", "Fireplace", "Attic storage", "Street parking permit"] },
  { id: "sunset-ridge", title: "Sunset Ridge residence", area: "Hillcrest", status: "sale", type: "House", price: 895000, beds: 4, baths: 3, sqft: 2900, img: "images/h1.svg",
    blurb: "A single-level modern home with wide hill views, a covered patio and a low-maintenance garden.",
    features: ["Single-level living", "Covered patio", "Hill views", "Rainwater tank", "Double glazing", "Wine store"] },
  { id: "garden-flats", title: "Garden Flats corner unit", area: "Eastgate", status: "rent", type: "Apartment", price: 1650, beds: 1, baths: 1, sqft: 720, img: "images/h6.svg",
    blurb: "A light corner flat with a private balcony, on a leafy street a short ride from the business district.",
    features: ["Private balcony", "Bike storage", "Laundry in unit", "Fibre internet", "Furnished option", "Shared garden"] }
];

/* Currency shown on prices. Change "USD" to "INR", "EUR", "GBP" and so on. */
window.CURRENCY = { code: "USD", locale: "en-US" };
