const express = require('express');
const { registerUser, loginUser, addToCart, getUserById } = require('../services/userService');
const { authRequired } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const user = await registerUser(req.body);
    res.json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const user = await loginUser(req.body);
    res.json(user);
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
});

router.post('/cart', authRequired('user'), async (req, res) => {
  try {
    const userId = req.user.userId;
    const { productId } = req.body;
    const cart = await addToCart(userId, productId);
    res.json({ cart });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/me', authRequired('user'), async (req, res) => {
  try {
    const user = await getUserById(req.user.userId);
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

