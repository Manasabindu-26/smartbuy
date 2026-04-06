const mongoose = require("mongoose");
const Product = require("./models/Product");

mongoose.connect("mongodb://127.0.0.1:27017/smartbuy");

const categories = [
  "Mobile",
  "Laptop",
  "Dress",
  "Shoes",
  "Watch",
  "Earrings",
  "Headphones",
  "Bag",
  "Beauty",
  "Sports"
];

const productNames = {
  Mobile: ["iPhone", "Samsung Galaxy", "OnePlus", "Realme", "Redmi"],
  Laptop: ["Dell Laptop", "HP Laptop", "Lenovo Thinkpad", "Asus Zenbook"],
  Dress: ["Women Kurti", "Summer Dress", "Party Gown", "Ethnic Wear"],
  Shoes: ["Nike Shoes", "Adidas Sneakers", "Running Shoes", "Casual Shoes"],
  Watch: ["Smart Watch", "Digital Watch", "Luxury Watch"],
  Earrings: ["Gold Earrings", "Diamond Earrings", "Silver Earrings"],
  Headphones: ["Bluetooth Headphones", "Gaming Headset", "Noise Headphones"],
  Bag: ["School Bag", "Travel Backpack", "Handbag"],
  Beauty: ["Face Cream", "Lipstick", "Makeup Kit"],
  Sports: ["Football", "Cricket Bat", "Badminton Racket"]
};

const products = [];

for (let i = 0; i < 500; i++) {

  const category = categories[Math.floor(Math.random() * categories.length)];

  const titleList = productNames[category];
  const title = titleList[Math.floor(Math.random() * titleList.length)];

  products.push({
    title: title,
    description: `High quality ${title}`,
    price: Math.floor(Math.random() * 4900) + 100,
    category: category,
    rating: (Math.random() * 2 + 3).toFixed(1),
    images: ["https://via.placeholder.com/300"]
  });
}

async function seed() {

  await Product.deleteMany();

  await Product.insertMany(products);

  console.log("500 products inserted");

  mongoose.connection.close();
}

seed();