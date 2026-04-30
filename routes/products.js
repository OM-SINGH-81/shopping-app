const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// Middleware: ensure user is authenticated
function isLoggedIn(req, res, next) {
  if (req.isAuthenticated()) return next();
  req.flash("error", "You must be logged in to access that page.");
  res.redirect("/login");
}

// GET /products — list all products
router.get("/", isLoggedIn, async (req, res) => {
  try {
    const products = await Product.find({});
    res.render("products/index", {
      products,
      user: req.user,
      success: req.flash("success"),
      error: req.flash("error"),
    });
  } catch (err) {
    req.flash("error", "Could not fetch products.");
    res.redirect("/");
  }
});

// GET /products/new — form to create new product
router.get("/new", isLoggedIn, (req, res) => {
  res.render("products/new", { user: req.user, error: req.flash("error") });
});

// POST /products — create new product
router.post("/", isLoggedIn, async (req, res) => {
  const { productName, price, description } = req.body;
  try {
    await Product.create({ productName, price, description });
    req.flash("success", `Product "${productName}" created successfully.`);
    res.redirect("/products");
  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/products/new");
  }
});

// GET /products/:id — show a single product
router.get("/:id", isLoggedIn, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      req.flash("error", "Product not found.");
      return res.redirect("/products");
    }
    res.render("products/show", {
      product,
      user: req.user,
      success: req.flash("success"),
      error: req.flash("error"),
    });
  } catch (err) {
    req.flash("error", "Product not found.");
    res.redirect("/products");
  }
});

// GET /products/:id/edit — edit form
router.get("/:id/edit", isLoggedIn, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      req.flash("error", "Product not found.");
      return res.redirect("/products");
    }
    res.render("products/edit", {
      product,
      user: req.user,
      error: req.flash("error"),
    });
  } catch (err) {
    req.flash("error", "Product not found.");
    res.redirect("/products");
  }
});

// PUT /products/:id — update product (price & description only)
router.put("/:id", isLoggedIn, async (req, res) => {
  const { price, description } = req.body;
  try {
    await Product.findByIdAndUpdate(
      req.params.id,
      { price, description },
      { new: true, runValidators: true }
    );
    req.flash("success", "Product updated successfully.");
    res.redirect(`/products/${req.params.id}`);
  } catch (err) {
    req.flash("error", err.message);
    res.redirect(`/products/${req.params.id}/edit`);
  }
});

// DELETE /products/:id
router.delete("/:id", isLoggedIn, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    req.flash("success", `Product "${product.productName}" deleted.`);
    res.redirect("/products");
  } catch (err) {
    req.flash("error", "Could not delete product.");
    res.redirect("/products");
  }
});

module.exports = router;
