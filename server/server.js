require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const connectDB = require("./database/dbConnect");
const connectCloudinary = require("./configs/cloudinary");
const userRouter = require("./routes/userRoute");
const sellerRouter = require("./routes/sellerRoute");
const productRouter = require("./routes/productRoute");
const cartRouter = require("./routes/cartRoute");
const addressRouter = require("./routes/addressRoute");
const orderRouter = require("./routes/orderRoute");
const { stripeWebHooks } = require("./controllers/orderController");

const app = express();
const PORT = process.env.PORT || 4000;

const allowedOrigins = ["http://localhost:5173","https://freshcart-two-lemon.vercel.app", process.env.FRONTEND_URL];

app.post("/stripe", express.raw({ type: "application/json" }), stripeWebHooks);

if (process.env.NODE_ENV !== "production") app.use(morgan("dev"));

// Middleware
app.use(helmet());
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) callback(null, true);
      else callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

// Routes
app.get("/", (req, res) => res.send("✅ Server is running!"));
app.use("/api/user", userRouter);
app.use("/api/seller", sellerRouter);
app.use("/api/product", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/address", addressRouter);
app.use("/api/order", orderRouter);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Error:", err.stack);
  res.status(500).json({ success: false, message: "Internal Server Error" });
});

// Start Server
const startServer = async () => {
  try {
    await connectDB();
    connectCloudinary();
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
