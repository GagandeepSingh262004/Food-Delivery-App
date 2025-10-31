const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/token");
const signUp = async (req, res) => {
  try {
    const { fullName, email, password, mobile, role } = req.body;
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User Already Exists" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be atleast 6 character." });
    }
    if (mobile.length < 10) {
      return res
        .status(400)
        .json({ message: "Mobile Number must be atleast 10 digits" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    user = await User.create({
      fullName,
      email,
      password,
      role,
      mobile,
      password: hashedPassword,
    });
    const token = generateToken(user._id);
    res.cookie("token", token, {
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
    });

    return res.status(201).json(user);
  } catch (error) {
    return res.status(500).json(`Sign up error${error}`);
  }
};
const signIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User does not Exists" });
    }

    const isMachted = await bcrypt.compare(password, user.password);
    if (!isMachted) {
      return res.status(400).json({ message: "Incorrect Password" });
    }
    const token = generateToken(user._id);
    res.cookie("token", token, {
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
    });

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json(`Sign up error${error}`);
  }
};
const signOut = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({ message: "Logout Successfully" });
  } catch (error) {
    return res.status(500).json(`Sign Out Error ${error}`);
  }
};
module.exports = {
  signUp,
  signIn,
  signOut,
};
