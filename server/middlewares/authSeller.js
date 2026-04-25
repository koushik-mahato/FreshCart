const jwt = require("jsonwebtoken");

const authSeller = (req, res, next) => {
  const { sellerToken } = req.cookies;

  if (!sellerToken) {
    return res.json({
      success: false,
      message: "Not Authorized",
    });
  }

  try {
    const decoded = jwt.verify(sellerToken, process.env.JWT_SECRET);

    if (decoded.email !== process.env.SELLER_EMAIL) {
      return res.json({
        success: false,
        message: "Not Authorized",
      });
    }

    // Attach seller info for controllers
    req.sellerEmail = decoded.email;

    next();
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = authSeller;


