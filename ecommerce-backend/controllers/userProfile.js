const bcrypt = require("bcryptjs");
const User = require("../models/user");

// @route GET /api/users/profile (protected)
const getProfile = async (req, res) => {
  res.json(req.user);
};

// @route PUT /api/users/profile (protected)
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.name = req.body.name || user.name;
    user.address = req.body.address ?? user.address;
    user.phone = req.body.phone ?? user.phone;

    if (req.body.password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(req.body.password, salt);
    }

    const updatedUser = await user.save();
    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      address: updatedUser.address,
      phone: updatedUser.phone,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route GET /api/users (protected, admin only)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getProfile, updateProfile, getAllUsers };
