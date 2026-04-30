const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
    },
  },
  {
    timestamps: { createdAt: "createdAt", updatedAt: false },
  }
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
