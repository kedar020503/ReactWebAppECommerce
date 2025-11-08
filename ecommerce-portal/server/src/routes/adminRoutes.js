const express = require('express');
const { adminLogin } = require('../services/authService');
const { listVendors, blacklistUser, blacklistProduct } = require('../services/adminService');
const { deleteProduct } = require('../services/productService');
const { authRequired } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/login', async (req, res) => {
  try {
    const admin = await adminLogin(req.body);
    res.json(admin);
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
});

router.get('/vendors', authRequired('admin'), async (req, res) => {
  try {
    const vendors = await listVendors();
    res.json(vendors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/blacklist/user', authRequired('admin'), async (req, res) => {
  try {
    const { userId, reason } = req.body;
    const user = await blacklistUser(userId, reason || 'Blacklisted by admin');
    res.json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.post('/blacklist/product', authRequired('admin'), async (req, res) => {
  try {
    const { productId, reason } = req.body;
    const product = await blacklistProduct(productId, reason || 'Blacklisted by admin');
    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/products/:productId', authRequired('admin'), async (req, res) => {
  try {
    await deleteProduct(req.params.productId);
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;

