const express = require("express");

const authSeller = require("../middlewares/authSeller");
const {
  sellerLogin,
  isSellerAuth,
  sellerLogout,
} = require("../controllers/sellerController");

const sellerRouter = express.Router();

sellerRouter.post("/login", sellerLogin);
sellerRouter.get("/is-auth", authSeller, isSellerAuth);
sellerRouter.post("/logout", authSeller, sellerLogout);

module.exports = sellerRouter;


