import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please enter product name"],
    },

    description: {
      type: String,
      required: [true, "Please enter product description"],
    },

    price: {
      type: Number,
      required: [true, "Please enter product price"],
    },

    // ⭐ Single main image (backwards compatible)
    image: {
      type: String,
      default: "https://via.placeholder.com/150",
    },

    // ⭐ Multiple product images
    images: {
      type: [String], // Array of image filenames
      required: false,
      default: [],
    },

    category: {
      type: String,
      required: true,
    },

    stock: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);
export default Product;
