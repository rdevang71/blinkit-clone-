const mongoose = require("mongoose");
const connectDB = require("./src/config/db");
const Product = require("./src/models/Product");

const products = [
  { name: "Milk", description: "Fresh 1L", price: 60, image: "/Images/c1.avif", countInStock: 20, category: "Dairy" },
  { name: "Rice", description: "Basmati 5kg", price: 499, image: "/Images/c2.avif", countInStock: 15, category: "Grains" },
  { name: "Oil", description: "Sunflower 1L", price: 150, image: "/Images/c3.avif", countInStock: 30, category: "Oils" }
];

connectDB().then(async () => {
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log("Seed complete");
  process.exit(0);
}).catch(err => {
  console.error(err);
  process.exit(1);
});
