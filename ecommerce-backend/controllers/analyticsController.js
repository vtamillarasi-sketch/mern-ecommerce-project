/**
 * Recommendation Engine
 * ----------------------
 * The assignment references a RapidMiner-based recommendation pipeline.
 * RapidMiner runs as a separate desktop/server application and is normally
 * invoked through its REST API (RapidMiner Server) or a scheduled batch job
 * that writes results back into MongoDB/a CSV that this API reads.
 *
 * This controller implements the SAME behaviour (content-based product
 * recommendations) directly in Node.js, so the feature works end-to-end
 * without an external RapidMiner deployment. If you have a real RapidMiner
 * Server instance, replace `computeRecommendations()` below with an axios
 * call to your RapidMiner REST endpoint and pass through its response.
 */

const Product = require("../models/product");

// Simple content-based scoring: same category + shared tags + similar price band
const computeRecommendations = async (baseProduct, limit = 6) => {
  const candidates = await Product.find({ _id: { $ne: baseProduct._id } });

  const scored = candidates.map((p) => {
    let score = 0;
    if (p.category === baseProduct.category) score += 3;
    if (p.brand && p.brand === baseProduct.brand) score += 1;

    const sharedTags = (p.tags || []).filter((t) => (baseProduct.tags || []).includes(t));
    score += sharedTags.length * 2;

    const priceDiff = Math.abs(p.price - baseProduct.price);
    const priceBand = baseProduct.price * 0.3 || 1;
    if (priceDiff <= priceBand) score += 1;

    score += (p.rating || 0) * 0.5;

    return { product: p, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.product);
};

// @route GET /api/recommendations/:productId
const getRecommendations = async (req, res) => {
  try {
    const baseProduct = await Product.findById(req.params.productId);
    if (!baseProduct) return res.status(404).json({ message: "Product not found" });

    const recommendations = await computeRecommendations(baseProduct);
    res.json(recommendations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route GET /api/recommendations/trending
const getTrending = async (req, res) => {
  try {
    const products = await Product.find({}).sort({ rating: -1, numReviews: -1 }).limit(8);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getRecommendations, getTrending };
