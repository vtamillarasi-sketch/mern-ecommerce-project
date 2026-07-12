const express = require("express");
const router = express.Router();
const { getRecommendations, getTrending } = require("../controllers/analyticsController");

router.get("/trending", getTrending);
router.get("/:productId", getRecommendations);

module.exports = router;
