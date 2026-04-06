const express = require("express");
const router = express.Router();
const Order = require("../models/Order");


// CREATE ORDER
router.post("/", async (req, res) => {
  try {

    const newOrder = new Order({
      ...req.body,
      status: "Pending"
    });

    const savedOrder = await newOrder.save();

    return res.status(200).json({
      message: "Order placed successfully",
      order: savedOrder
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      message: "Server Error"
    });

  }
});


// GET USER ORDERS
router.get("/:email", async (req, res) => {
  try {

    const orders = await Order.find({
      userEmail: req.params.email
    });

    res.json(orders);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Error fetching orders"
    });

  }
});


// UPDATE ORDER STATUS
router.put("/:id", async (req, res) => {
  try {

    const status = req.body.status;

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status: status },
      { new: true }
    );

    res.json(updatedOrder);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Error updating order statuswwwwww"
    });

  }
});

module.exports = router;