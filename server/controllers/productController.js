const cloudinary = require("cloudinary").v2;
const Product = require("../models/productSchema");

// Add Product
const addProduct = async (req, res) => {
  try {
    let productData = JSON.parse(req.body.productData);
    const images = req.files;
    let imagesUrl = await Promise.all(
      images.map(async (item) => {
        let result = await cloudinary.uploader.upload(item.path, {
          resource_type: "image",
        });
        return result.secure_url;
      })
    );
    await Product.create({ ...productData, image: imagesUrl });

    res.json({
      success: true,
      message: "Product Added",
    });
  } catch (error) {
    console.log(error.message);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Products
const productList = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json({
      success: true,
      products,
    });
  } catch (error) {
    console.log(error.message);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Product by ID
const productById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id)
      return res.json({
        success: false,
        message: "Product ID required",
      });

    const product = await Product.findById(id);
    if (!product)
      return res.json({
        success: false,
        message: "Product not found",
      });

    res.json({ success: true, product });
  } catch (error) {
    console.log(error.message);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// Update Stock
const changeStock = async (req, res) => {
  try {
    const { id, inStock } = req.body;
    if (!id)
      return res.json({
        success: false,
        message: "Product ID required",
      });

    await Product.findByIdAndUpdate(id, { inStock });
    res.json({
      success: true,
      message: "Stock Updated",
    });
  } catch (error) {
    console.log(error.message);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { addProduct, productList, productById, changeStock };
