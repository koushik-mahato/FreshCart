const jwt = require("jsonwebtoken");

const authUser = (req, res, next) => {
  const { token } = req.cookies;

  if (!token) {
    return res.json({
      success: false,
      message: "Not Authorized",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.id) {
      return res.json({
        success: false,
        message: "Not Authorized",
      });
    }

    // Attach userId directly to req object
    req.userId = decoded.id;

    next();
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = authUser;
