const express = require("express");
const router = express.Router();
const Review = require("../models/Review");


// ADD REVIEW
router.post("/", async (req, res) => {

  try {

    const newReview = new Review(req.body);

    const savedReview = await newReview.save();

    res.json(savedReview);

  } catch (error) {

    res.status(500).json({ message: "Server Error" });

  }

});


// GET REVIEWS FOR A PRODUCT
router.get("/:productId", async (req, res) => {

  try {

    const reviews = await Review.find({
      productId: req.params.productId
    });

    res.json(reviews);

  } catch (error) {

    res.status(500).json({ message: "Server Error" });

  }

});

module.exports = router;