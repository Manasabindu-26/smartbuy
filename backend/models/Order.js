const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

  userEmail: String,

  products: [
    {
      title: String,
      price: Number,
      quantity: Number
    }
  ],

  totalPrice: Number,
  address: String,
  phone: String,

  status: {
    type: String,
    default: "Pending"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Order", orderSchema);