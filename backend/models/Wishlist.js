const mongoose = require("mongoose");

const wishlistSchema = new mongoose.Schema({

  userEmail: {
    type: String,
    required: true
  },

  productId: {
    type: String,
    required: true
  },

  title: String,
  price: Number,
  image: String,

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Wishlist", wishlistSchema);