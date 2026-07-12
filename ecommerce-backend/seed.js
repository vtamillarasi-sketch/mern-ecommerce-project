// Run with: npm run seed
// Populates the database with sample products so the recommendation
// engine and product listing have data to work with.
const dotenv = require("dotenv");
const connectDB = require("./config/dbConnection");
const Product = require("./models/product");

dotenv.config();

const sampleProducts = [
  // Electronics
  { name: "Wireless Headphones", description: "Over-ear Bluetooth headphones with noise cancellation.", price: 59.99, category: "Electronics", brand: "SoundPro", stock: 50, rating: 4.5, numReviews: 120, tags: ["audio", "bluetooth", "wireless"], imageUrl: "https://loremflickr.com/300/300/headphones" },
  { name: "Smart Watch", description: "Fitness tracking smart watch with heart-rate monitor.", price: 89.99, category: "Electronics", brand: "FitLife", stock: 30, rating: 4.2, numReviews: 85, tags: ["fitness", "wearable"], imageUrl: "https://loremflickr.com/300/300/smartwatch" },
  { name: "Bluetooth Speaker", description: "Portable waterproof Bluetooth speaker.", price: 34.99, category: "Electronics", brand: "SoundPro", stock: 60, rating: 4.4, numReviews: 150, tags: ["audio", "bluetooth", "portable"], imageUrl: "https://loremflickr.com/300/300/speaker" },
  { name: "Wireless Earbuds", description: "True wireless earbuds with charging case and touch controls.", price: 44.99, category: "Electronics", brand: "SoundPro", stock: 90, rating: 4.3, numReviews: 210, tags: ["audio", "bluetooth", "wireless"], imageUrl: "https://loremflickr.com/300/300/earbuds" },
  { name: "4K Action Camera", description: "Waterproof action camera with 4K video and image stabilization.", price: 129.99, category: "Electronics", brand: "ViewTech", stock: 20, rating: 4.6, numReviews: 75, tags: ["camera", "outdoor"], imageUrl: "https://loremflickr.com/300/300/actioncamera" },
  { name: "Portable Power Bank", description: "20000mAh fast-charging power bank with dual USB ports.", price: 24.99, category: "Electronics", brand: "ChargeUp", stock: 120, rating: 4.1, numReviews: 300, tags: ["charging", "travel"], imageUrl: "https://loremflickr.com/300/300/powerbank" },
  { name: "Mechanical Keyboard", description: "RGB backlit mechanical keyboard with tactile switches.", price: 54.99, category: "Electronics", brand: "TypeMaster", stock: 45, rating: 4.5, numReviews: 98, tags: ["computer", "gaming"], imageUrl: "https://loremflickr.com/300/300/keyboard" },
  { name: "Wireless Mouse", description: "Ergonomic wireless mouse with adjustable DPI.", price: 18.99, category: "Electronics", brand: "TypeMaster", stock: 150, rating: 4.0, numReviews: 130, tags: ["computer", "wireless"], imageUrl: "https://loremflickr.com/300/300/mouse,computer" },
  { name: "27-inch Monitor", description: "27-inch QHD monitor with 75Hz refresh rate.", price: 179.99, category: "Electronics", brand: "ViewTech", stock: 18, rating: 4.5, numReviews: 52, tags: ["computer", "display"], imageUrl: "https://loremflickr.com/300/300/monitor,screen" },
  { name: "Webcam HD", description: "1080p HD webcam with built-in noise-cancelling mic.", price: 32.99, category: "Electronics", brand: "ViewTech", stock: 70, rating: 4.1, numReviews: 64, tags: ["computer", "video-call"], imageUrl: "https://loremflickr.com/300/300/webcam" },
  { name: "Portable SSD 1TB", description: "USB-C portable SSD with 1TB storage and fast transfer speeds.", price: 84.99, category: "Electronics", brand: "ChargeUp", stock: 40, rating: 4.7, numReviews: 58, tags: ["storage", "computer"], imageUrl: "https://loremflickr.com/300/300/harddrive,storage" },
  { name: "Smart LED Bulb", description: "Wi-Fi enabled smart bulb with app and voice control.", price: 12.99, category: "Electronics", brand: "BrightHome", stock: 180, rating: 4.2, numReviews: 140, tags: ["smart-home", "lighting"], imageUrl: "https://loremflickr.com/300/300/lightbulb" },

  // Footwear
  { name: "Running Shoes", description: "Lightweight breathable running shoes.", price: 45.0, category: "Footwear", brand: "RunFast", stock: 100, rating: 4.0, numReviews: 60, tags: ["sports", "shoes"], imageUrl: "https://loremflickr.com/300/300/runningshoes" },
  { name: "Casual Sneakers", description: "Everyday canvas sneakers with cushioned insole.", price: 32.99, category: "Footwear", brand: "UrbanStep", stock: 80, rating: 4.2, numReviews: 145, tags: ["casual", "shoes"], imageUrl: "https://loremflickr.com/300/300/sneakers" },
  { name: "Hiking Boots", description: "Waterproof hiking boots with ankle support.", price: 74.99, category: "Footwear", brand: "TrailMaster", stock: 35, rating: 4.7, numReviews: 88, tags: ["outdoor", "shoes"], imageUrl: "https://loremflickr.com/300/300/hikingboots" },
  { name: "Slide Sandals", description: "Comfortable cushioned slide sandals for everyday wear.", price: 15.99, category: "Footwear", brand: "UrbanStep", stock: 200, rating: 3.9, numReviews: 54, tags: ["casual", "summer"], imageUrl: "https://loremflickr.com/300/300/sandals" },
  { name: "Trail Running Shoes", description: "Grippy trail running shoes for off-road terrain.", price: 64.99, category: "Footwear", brand: "TrailMaster", stock: 40, rating: 4.4, numReviews: 47, tags: ["sports", "outdoor"], imageUrl: "https://loremflickr.com/300/300/trailrunning,shoes" },
  { name: "Formal Leather Shoes", description: "Classic leather oxford shoes for formal occasions.", price: 69.99, category: "Footwear", brand: "UrbanStep", stock: 25, rating: 4.5, numReviews: 33, tags: ["formal", "leather"], imageUrl: "https://loremflickr.com/300/300/dressshoes" },

  // Fitness
  { name: "Yoga Mat", description: "Non-slip eco-friendly yoga mat.", price: 25.5, category: "Fitness", brand: "ZenFit", stock: 75, rating: 4.7, numReviews: 200, tags: ["fitness", "yoga"], imageUrl: "https://loremflickr.com/300/300/yogamat" },
  { name: "Adjustable Dumbbell Set", description: "Space-saving adjustable dumbbells, 5-25 lbs per hand.", price: 119.99, category: "Fitness", brand: "IronCore", stock: 15, rating: 4.6, numReviews: 40, tags: ["fitness", "strength"], imageUrl: "https://loremflickr.com/300/300/dumbbell" },
  { name: "Resistance Bands Set", description: "5-piece resistance band set with varying tension levels.", price: 14.99, category: "Fitness", brand: "ZenFit", stock: 140, rating: 4.4, numReviews: 175, tags: ["fitness", "home-gym"], imageUrl: "https://loremflickr.com/300/300/resistanceband" },
  { name: "Foam Roller", description: "High-density foam roller for muscle recovery.", price: 21.99, category: "Fitness", brand: "IronCore", stock: 60, rating: 4.3, numReviews: 66, tags: ["fitness", "recovery"], imageUrl: "https://loremflickr.com/300/300/foamroller" },
  { name: "Jump Rope", description: "Speed jump rope with adjustable length and ball bearings.", price: 9.99, category: "Fitness", brand: "IronCore", stock: 160, rating: 4.1, numReviews: 92, tags: ["fitness", "cardio"], imageUrl: "https://loremflickr.com/300/300/jumprope" },
  { name: "Yoga Block Set", description: "Pair of high-density EVA foam yoga blocks.", price: 13.99, category: "Fitness", brand: "ZenFit", stock: 100, rating: 4.5, numReviews: 58, tags: ["fitness", "yoga"], imageUrl: "https://loremflickr.com/300/300/yoga,block" },

  // Accessories
  { name: "Backpack", description: "Durable laptop backpack with USB charging port.", price: 39.99, category: "Accessories", brand: "TravelGear", stock: 40, rating: 4.3, numReviews: 95, tags: ["travel", "bag"], imageUrl: "https://loremflickr.com/300/300/backpack" },
  { name: "Leather Wallet", description: "Slim genuine leather wallet with RFID protection.", price: 22.99, category: "Accessories", brand: "UrbanStep", stock: 100, rating: 4.5, numReviews: 112, tags: ["leather", "everyday"], imageUrl: "https://loremflickr.com/300/300/wallet,leather" },
  { name: "Sunglasses", description: "Polarized UV-protection sunglasses with classic frame.", price: 27.99, category: "Accessories", brand: "SunShade", stock: 85, rating: 4.2, numReviews: 70, tags: ["summer", "fashion"], imageUrl: "https://loremflickr.com/300/300/sunglasses" },
  { name: "Travel Duffel Bag", description: "Spacious weekend duffel bag with shoe compartment.", price: 49.99, category: "Accessories", brand: "TravelGear", stock: 30, rating: 4.4, numReviews: 58, tags: ["travel", "bag"], imageUrl: "https://loremflickr.com/300/300/duffelbag" },
  { name: "Analog Wrist Watch", description: "Classic stainless steel analog wrist watch.", price: 45.99, category: "Accessories", brand: "SunShade", stock: 50, rating: 4.3, numReviews: 44, tags: ["fashion", "everyday"], imageUrl: "https://loremflickr.com/300/300/wristwatch" },
  { name: "Baseball Cap", description: "Adjustable cotton baseball cap, one size fits most.", price: 14.99, category: "Accessories", brand: "UrbanStep", stock: 130, rating: 4.0, numReviews: 61, tags: ["fashion", "casual"], imageUrl: "https://loremflickr.com/300/300/baseballcap" },

  // Home
  { name: "Desk Lamp", description: "LED desk lamp with adjustable brightness.", price: 19.99, category: "Home", brand: "BrightHome", stock: 80, rating: 4.1, numReviews: 40, tags: ["home", "lighting"], imageUrl: "https://loremflickr.com/300/300/desklamp" },
  { name: "Coffee Maker", description: "Programmable drip coffee maker, 12-cup capacity.", price: 49.99, category: "Home", brand: "BrewMaster", stock: 25, rating: 4.6, numReviews: 110, tags: ["kitchen", "appliance"], imageUrl: "https://loremflickr.com/300/300/coffeemaker" },
  { name: "Electric Kettle", description: "Fast-boil electric kettle with auto shut-off.", price: 29.99, category: "Home", brand: "BrewMaster", stock: 55, rating: 4.3, numReviews: 90, tags: ["kitchen", "appliance"], imageUrl: "https://loremflickr.com/300/300/kettle" },
  { name: "Throw Blanket", description: "Soft fleece throw blanket, machine washable.", price: 17.99, category: "Home", brand: "CozyHome", stock: 70, rating: 4.5, numReviews: 130, tags: ["home", "comfort"], imageUrl: "https://loremflickr.com/300/300/blanket" },
  { name: "Scented Candle Set", description: "Set of 3 soy wax candles in seasonal scents.", price: 16.99, category: "Home", brand: "CozyHome", stock: 95, rating: 4.4, numReviews: 84, tags: ["home", "decor"], imageUrl: "https://loremflickr.com/300/300/candle" },
  { name: "Non-Stick Cookware Set", description: "8-piece non-stick pots and pans set.", price: 69.99, category: "Home", brand: "BrewMaster", stock: 20, rating: 4.5, numReviews: 62, tags: ["kitchen", "cookware"], imageUrl: "https://loremflickr.com/300/300/cookware,pots" },
  { name: "Memory Foam Pillow", description: "Contoured memory foam pillow for neck support.", price: 24.99, category: "Home", brand: "CozyHome", stock: 65, rating: 4.6, numReviews: 101, tags: ["home", "bedroom"], imageUrl: "https://loremflickr.com/300/300/pillow" },
  { name: "Wall Clock", description: "Minimalist silent-sweep wall clock, 12-inch.", price: 18.99, category: "Home", brand: "BrightHome", stock: 60, rating: 4.2, numReviews: 37, tags: ["home", "decor"], imageUrl: "https://loremflickr.com/300/300/wallclock" },
  { name: "Air Purifier", description: "HEPA air purifier for rooms up to 300 sq ft.", price: 79.99, category: "Home", brand: "BrightHome", stock: 22, rating: 4.5, numReviews: 55, tags: ["home", "appliance"], imageUrl: "https://loremflickr.com/300/300/airpurifier" },
  { name: "Storage Organizer Bins", description: "Set of 6 stackable fabric storage bins.", price: 22.99, category: "Home", brand: "CozyHome", stock: 90, rating: 4.3, numReviews: 48, tags: ["home", "storage"], imageUrl: "https://loremflickr.com/300/300/storagebin" },

  // Apparel
  { name: "Cotton T-Shirt", description: "Breathable 100% cotton crew-neck t-shirt.", price: 12.99, category: "Apparel", brand: "UrbanStep", stock: 200, rating: 4.1, numReviews: 220, tags: ["clothing", "casual"], imageUrl: "https://loremflickr.com/300/300/tshirt" },
  { name: "Denim Jacket", description: "Classic fit denim jacket with button closure.", price: 54.99, category: "Apparel", brand: "UrbanStep", stock: 45, rating: 4.4, numReviews: 77, tags: ["clothing", "outerwear"], imageUrl: "https://loremflickr.com/300/300/denimjacket" },
  { name: "Wool Beanie", description: "Warm knit wool beanie for cold weather.", price: 11.99, category: "Apparel", brand: "CozyHome", stock: 110, rating: 4.2, numReviews: 48, tags: ["clothing", "winter"], imageUrl: "https://loremflickr.com/300/300/beanie,hat" },
  { name: "Hooded Sweatshirt", description: "Fleece-lined pullover hoodie with kangaroo pocket.", price: 29.99, category: "Apparel", brand: "UrbanStep", stock: 90, rating: 4.5, numReviews: 132, tags: ["clothing", "casual"], imageUrl: "https://loremflickr.com/300/300/hoodie" },
  { name: "Slim Fit Jeans", description: "Stretch denim slim fit jeans, five-pocket styling.", price: 39.99, category: "Apparel", brand: "UrbanStep", stock: 75, rating: 4.3, numReviews: 96, tags: ["clothing", "denim"], imageUrl: "https://loremflickr.com/300/300/jeans" },
  { name: "Rain Jacket", description: "Lightweight packable rain jacket with hood.", price: 44.99, category: "Apparel", brand: "TrailMaster", stock: 38, rating: 4.4, numReviews: 41, tags: ["clothing", "outdoor"], imageUrl: "https://loremflickr.com/300/300/rainjacket" },

  // Toys & Games
  { name: "Building Blocks Set", description: "500-piece creative building blocks set for kids.", price: 34.99, category: "Toys", brand: "PlayWorks", stock: 55, rating: 4.7, numReviews: 88, tags: ["kids", "toys"], imageUrl: "https://loremflickr.com/300/300/buildingblocks,toy" },
  { name: "Board Game Classic", description: "Family strategy board game for 2-6 players.", price: 24.99, category: "Toys", brand: "PlayWorks", stock: 40, rating: 4.6, numReviews: 73, tags: ["games", "family"], imageUrl: "https://loremflickr.com/300/300/boardgame" },
  { name: "Remote Control Car", description: "Off-road RC car with rechargeable battery.", price: 42.99, category: "Toys", brand: "PlayWorks", stock: 30, rating: 4.3, numReviews: 52, tags: ["kids", "toys"], imageUrl: "https://loremflickr.com/300/300/rccar,toy" },
  { name: "Puzzle 1000-Piece", description: "1000-piece jigsaw puzzle, scenic landscape design.", price: 15.99, category: "Toys", brand: "PlayWorks", stock: 70, rating: 4.5, numReviews: 64, tags: ["games", "family"], imageUrl: "https://loremflickr.com/300/300/jigsawpuzzle" },

  // Books & Stationery
  { name: "Hardcover Notebook Set", description: "Pack of 3 lined hardcover notebooks, A5 size.", price: 13.99, category: "Stationery", brand: "PaperCo", stock: 150, rating: 4.4, numReviews: 76, tags: ["office", "stationery"], imageUrl: "https://loremflickr.com/300/300/notebook" },
  { name: "Gel Pen Set", description: "24-color gel pen set for journaling and art.", price: 9.99, category: "Stationery", brand: "PaperCo", stock: 200, rating: 4.5, numReviews: 118, tags: ["office", "art"], imageUrl: "https://loremflickr.com/300/300/pens" },
  { name: "Desk Organizer", description: "Bamboo desk organizer with multiple compartments.", price: 21.99, category: "Stationery", brand: "PaperCo", stock: 65, rating: 4.3, numReviews: 39, tags: ["office", "storage"], imageUrl: "https://loremflickr.com/300/300/deskorganizer" },
];

const seed = async () => {
  await connectDB();
  await Product.deleteMany({});
  await Product.insertMany(sampleProducts);
  console.log("Sample products seeded successfully.");
  process.exit();
};

seed();