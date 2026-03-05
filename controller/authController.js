const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const AuthUser = require("../models/authUserModel");

exports.showLogin = (req, res) => {
  res.render("login");
};

exports.register = async (req, res) => {
  try {
    const { firstName, lastName, email, password, confirmPassword } = req.body;

    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      return res.status(400).send("All fields are required");
    }

    if (password !== confirmPassword) {
      return res.status(400).send("Passwords do not match");
    }

    const existingUser = await AuthUser.findOne({ email });
    if (existingUser) {
      return res.status(400).send("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await AuthUser.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });

    return res.redirect("/login");
  } catch (err) {
    return res.status(500).send("Server error");
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send("Email and password are required");
    }

    const user = await AuthUser.findOne({ email });
    if (!user) {
      return res.status(400).send("Invalid credentials");
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.status(400).send("Invalid credentials");
    }

    const fullName = `${user.firstName} ${user.lastName}`;

    const token = jwt.sign(
      { id: user._id, name: fullName },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("token", token, { httpOnly: true });

    return res.redirect("/");
  } catch (err) {
    return res.status(500).send("Server error");
  }
};

exports.logout = (req, res) => {
  res.clearCookie("token");
  return res.redirect("/login");
};