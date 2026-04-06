const express = require("express");
const router = express.Router();
const Product = require("../models/Product");


/* ===============================
   ADD PRODUCT API
   Used to add product into DB */
router.post("/", async (req, res) => {
  try {

    const product = new Product(req.body); // data coming from frontend / Postman

    const savedProduct = await product.save();

    res.json(savedProduct);

  } catch (error) {

    res.status(500).json({ message: "Server Error" });

  }
});


/* ===============================
   GET PRODUCTS (SEARCH + FILTER)
   =============================== */
router.get("/", async (req, res) => {
  try {

    const { search, category } = req.query;

    let query = {};

    // Search by product title
    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    // Filter by category
    if (category) {
      query.category = category;
    }

    const products = await Product.find(query);

    res.json(products);

  } catch (error) {

    res.status(500).json({ message: "Server Error" });

  }
});


/* ===============================
   GET SINGLE PRODUCT
   =============================== */
router.get("/:id", async (req, res) => {
  try {

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);

  } catch (error) {

    res.status(500).json({ message: "Server Error" });

  }
});


/* ===============================
   UPDATE PRODUCT (ADMIN)
   =============================== */
router.put("/:id", async (req, res) => {
  try {

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedProduct);

  } catch (error) {

    res.status(500).json({ message: "Server Error" });

  }
});


/* ===============================
   DELETE PRODUCT (ADMIN)
   =============================== */
router.delete("/:id", async (req, res) => {
  try {

    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });

  } catch (error) {

    res.status(500).json({ message: "Server Error" });

  }
});

module.exports = router;