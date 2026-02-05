const express = require("express");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model.js");

const authRouter = express.Router();

authRouter.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const userExist = await userModel.findOne({ email });

  if (userExist) {
    return res.status(409).json({ message: "User already exists" });
  }

  const user = await userModel.create({ name, email, password });

  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
  );

  res.cookie("jwt_token", token);

  res.status(201).json({ message: "User created successfully", user, token });
});

module.exports = authRouter;
