const express = require("express");
const router = express.Router();
const passport = require("passport");
const User = require("../models/User");

// GET /register
router.get("/register", (req, res) => {
  res.render("auth/register", { error: req.flash("error"), success: req.flash("success") });
});

// POST /register
router.post("/register", async (req, res) => {
  const { username, age, phoneNumber, gender, password } = req.body;
  try {
    const newUser = new User({ username, age, phoneNumber, gender });
    await User.register(newUser, password);
    passport.authenticate("local")(req, res, () => {
      req.flash("success", "Welcome! You are now registered and logged in.");
      res.redirect("/products");
    });
  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/register");
  }
});

// GET /login
router.get("/login", (req, res) => {
  res.render("auth/login", { error: req.flash("error") });
});

// POST /login
router.post(
  "/login",
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  (req, res) => {
    req.flash("success", `Welcome back, ${req.user.username}!`);
    res.redirect("/products");
  }
);

// GET /logout
router.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.flash("success", "Logged out successfully.");
    res.redirect("/login");
  });
});

module.exports = router;
