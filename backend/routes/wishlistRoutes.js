const express = require("express");
const router = express.Router();
const Wishlist = require("../models/Wishlist");


// ADD TO WISHLIST
router.post("/", async (req, res) => {

  try {

    const item = new Wishlist(req.body);

    const savedItem = await item.save();

    res.json(savedItem);

  } catch (error) {

    res.status(500).json({ message: "Server Error" });

  }

});


// GET USER WISHLIST
router.get("/:email", async (req, res) => {

  try {

    const items = await Wishlist.find({
      userEmail: req.params.email
    });

    res.json(items);

  } catch (error) {

    res.status(500).json({ message: "Error fetching wishlist" });

  }

});


// REMOVE FROM WISHLIST
router.delete("/:id", async (req, res) => {

  try {

    await Wishlist.findByIdAndDelete(req.params.id);

    res.json({ message: "Removed from wishlist" });

  } catch (error) {

    res.status(500).json({ message: "Server Error" });

  }

});

module.exports = router;