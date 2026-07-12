const express = require("express");
const router = express.Router();
const { getProfile, updateProfile, getAllUsers } = require("../controllers/userProfile");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.get("/", protect, adminOnly, getAllUsers);

module.exports = router;
