const express = require("express");
const {signUp, logIn} = require("../controllers/user.controller.js")

const authRouter = express.Router();

authRouter.post("/signup", signUp);
authRouter.post("/logIn", logIn)

module.exports = authRouter;
