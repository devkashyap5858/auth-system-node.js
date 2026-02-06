const generateToken = require("../../../../Day-12/src/config/token.js");
const bcrypt = require("bcryptjs");
const userModel = require("../models/user.model.js");

async function signUp(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const userExist = await userModel.findOne({ email });

    if (userExist) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      name,
      email,
      password: hashPassword,
    });

    const token = generateToken(user._id);

    res.cookie("jwt_token", token);

    res.status(201).json({ message: "User created successfully", user, token });

  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
}

async function logIn(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: "All fields are required" });
    }

    const userExist = await userModel.findOne({ email });

    if (!userExist) {
      return res.status(404).json({ message: "User not found" });
    }

    const match = await bcrypt.compare(password, userExist.password);

    if (!match) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    const token = generateToken(userExist._id);

    res.cookie("jwt_token", token);

    res.status(200).json({ message: "User logIn successfully", name : userExist.name , token });

  } catch (error) {
    console.error("LogIn Error:", error);
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
}
module.exports = { signUp, logIn };
