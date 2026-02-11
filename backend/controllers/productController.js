// controllers/productController.js
import Product from "../models/Product.js";

// @desc Get all products
export const getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (err) {
    next(err);
  }
};

// @desc Create a new product
export const createProduct = async (req, res, next) => {
  try {
    let productData = req.body;

    // If image uploaded (multer + cloudinary/local)
    if (req.file) {
      productData.image = req.file.path;
    }

    const product = await Product.create(productData);
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
};

// @desc Get a single product by ID
export const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }

    res.status(200).json(product);
  } catch (err) {
    next(err);
  }
};

// @desc Update a product
export const updateProduct = async (req, res, next) => {
  try {
    const productId = req.params.id;
    const updates = req.body;

    // If image is uploaded, add it to updates
    if (req.file) {
      updates.image = req.file.path;
    }

    const product = await Product.findById(productId);

    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }

    Object.assign(product, updates);
    const updated = await product.save();

    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
};

// @desc Delete a product
export const deleteProduct = async (req, res, next) => {
  try {
    const productId = req.params.id;

    const product = await Product.findById(productId);
    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }

    // Updated method (remove() is deprecated)
    await product.deleteOne();

    res.status(200).json({ message: "Product removed" });
  } catch (err) {
    next(err);
  }
};
