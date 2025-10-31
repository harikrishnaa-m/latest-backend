const users = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
exports.addUser = async (req, res) => {
  const { username, password, email, profilepic } = req.body;
  try {
    const existingUser = await users.findOne({ email });
    if (existingUser) {
      res.status(400).json("User already exists");
    } else {
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = new users({
        username,
        password: hashedPassword,
        email,
        profilepic,
      });
      await newUser.save();
      res.status(200).json(newUser);
    }
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.login = async (req, res) => {
  console.log("Incoming body:", req.body);
  const { email, password } = req.body;
  try {
    const existingUser = await users.findOne({ email });
    if (existingUser) {
      if (await bcrypt.compare(password, existingUser.password)) {
        const token = jwt.sign({ email: existingUser.email }, "superkey2025");
        const { password: _, ...userData } = existingUser._doc;
        res.status(200).json({ userData, token });
      } else {
        res.status(400).json("Password missmatch");
      }
    } else {
      res.status(400).json("User doesnt exists");
    }
  } catch (err) {
    res.status(500).json(err);
  }
};
