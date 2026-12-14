
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const tokenFor = (user) =>
  jwt.sign(
    {
      id: user._id,
      email: user.email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );

const safe = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  dateOfBirth: user.dateOfBirth,
});

export async function register(req, res) {
  try {
    const { name, email, password } = req.body;

    if (
      !name ||
      !email ||
      !password ||
      password.length < 8
    ) {
      return res.status(400).json({
        message:
          "Name, email, and password (minimum 8 characters) are required.",
      });
    }

    if (await User.findOne({ email: email.toLowerCase() })) {
      return res.status(409).json({
        message: "Email is already registered.",
      });
    }

    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 12),
    });

    res.status(201).json({
      user: safe(user),
      token: tokenFor(user),
    });
  } catch (e) {
    res.status(400).json({
      message: e.message,
    });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      email: email?.toLowerCase(),
    });

    if (
      !user ||
      !await bcrypt.compare(password || "", user.password)
    ) {
      return res.status(401).json({
        message: "Incorrect email or password.",
      });
    }

    res.json({
      user: safe(user),
      token: tokenFor(user),
    });
  } catch (e) {
    res.status(500).json({
      message: "Login failed",
    });
  }
}

export async function getProfile(req, res) {
  const user = await User.findById(req.user.id)
    .select("-password");

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.json(safe(user));
}

export async function updateProfile(req, res) {
  try {
    const allowed = {
      name: req.body.name,
      phone: req.body.phone,
      dateOfBirth: req.body.dateOfBirth,
    };

    Object.keys(allowed).forEach((k) => {
      allowed[k] === undefined && delete allowed[k];
    });

    const user = await User.findByIdAndUpdate(
      req.user.id,
      allowed,
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    res.json(safe(user));
  } catch (e) {
    res.status(400).json({
      message: e.message,
    });
  }
}
