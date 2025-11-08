const express = require('express');
const { registerVendor, loginVendor, addProduct, getVendorProducts, getVendorInsights } = require('../services/vendorService');
const { authRequired } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const vendor = await registerVendor(req.body);
    res.json(vendor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const vendor = await loginVendor(req.body);
    res.json(vendor);
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
});

router.post('/products', authRequired('vendor'), async (req, res) => {
  try {
    const vendorId = req.user.vendorId;
    const product = await addProduct({ vendorId, ...req.body });
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/products', authRequired('vendor'), async (req, res) => {
  try {
    const vendorId = req.user.vendorId;
    const products = await getVendorProducts(vendorId);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/insights', authRequired('vendor'), async (req, res) => {
  try {
    const vendorId = req.user.vendorId;
    const insights = await getVendorInsights(vendorId);
    res.json(insights);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

