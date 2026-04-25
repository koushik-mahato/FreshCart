const User = require("../models/userSchema");

// Update Cart Data
const updateCart = async (req, res) => {
  try {
    const userId = req.userId;
    const { cartItems } = req.body;

    if (!cartItems || typeof cartItems !== "object") {
      return res.json({
        success: false,
        message: "Invalid cart data",
      });
    }

    await User.findByIdAndUpdate(userId, { cartItems }, { new: true });

    res.json({
      success: true,
      message: "Cart Updated",
    });
  } catch (error) {
    console.log(error.message);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = updateCart;

