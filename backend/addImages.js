const mongoose = require("mongoose");
const Product = require("./models/Product");

mongoose.connect("mongodb://127.0.0.1:27017/smartbuy")
.then(async () => {

console.log("MongoDB Connected");

const products = await Product.find();

for (let product of products) {

product.images = ["https://t3.ftcdn.net/jpg/03/01/43/34/360_F_301433403_PPbYyTDrhsBmYJ2WzOLry45JrdRnur1A.jpg"];

await product.save();

}

console.log("Images added to all products");

process.exit();

})
.catch(err => console.log(err));