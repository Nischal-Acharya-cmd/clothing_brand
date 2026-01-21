const express = require('express');
const router = express.Router();
const controller = require('../controllers/authController');
const jwt = require('jsonwebtoken');
const axios = require('axios');
const User = require('../models/User');

// Public
router.post('/register', controller.register);
router.post('/login', controller.login);

// Middleware to protect routes and set req.user
router.use((req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth) return next();
  const token = auth.replace('Bearer ', '');
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'change_this_secret');
    req.user = decoded;
  } catch (err) {
    // ignore invalid token
  }
  next();
});

router.get('/me', controller.me);

router.put('/me', controller.updateMe);
router.post('/forgot', controller.forgot);
router.post('/reset', controller.reset);

// Start Google OAuth flow
router.get('/google', (req, res) => {
  const redirect = req.query.redirect || process.env.FRONTEND_URL || 'http://localhost:5173';
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const redirectUri = `${req.protocol}://${req.get('host')}/api/auth/google/callback`;
  const scope = encodeURIComponent('openid email profile');
  const state = encodeURIComponent(JSON.stringify({ redirect }));
  const url = `https://accounts.google.com/o/oauth2/v2/auth?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${scope}&access_type=offline&prompt=consent&state=${state}`;
  res.redirect(url);
});

// Google OAuth callback
router.get('/google/callback', async (req, res, next) => {
  try {
    const code = req.query.code;
    const state = req.query.state ? JSON.parse(decodeURIComponent(req.query.state)) : {};
    const redirect = state.redirect || process.env.FRONTEND_URL || 'http://localhost:5173';

    if (!code) return res.status(400).send('No code provided');

    const tokenRes = await axios.post('https://oauth2.googleapis.com/token', null, {
      params: {
        code,
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        redirect_uri: `${req.protocol}://${req.get('host')}/api/auth/google/callback`,
        grant_type: 'authorization_code',
      },
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });

    const { access_token } = tokenRes.data;
    if (!access_token) return res.status(400).send('Failed to obtain access token');

    const userRes = await axios.get('https://openidconnect.googleapis.com/v1/userinfo', {
      headers: { Authorization: `Bearer ${access_token}` },
    });

    const profile = userRes.data;
    if (!profile || !profile.email) return res.status(400).send('Failed to fetch user profile');

    // upsert user
    const email = profile.email.toLowerCase();
    let user = await User.findOne({ email });
    if (!user) {
      user = new User({ email, name: profile.name || profile.email, passwordHash: 'oauth', isAdmin: false });
      await user.save();
    }

    const token = jwt.sign({ sub: user._id, email: user.email, name: user.name, isAdmin: user.isAdmin }, process.env.JWT_SECRET || 'change_this_secret', { expiresIn: '7d' });

    // redirect back to frontend with token
    const final = `${redirect}${redirect.includes('?') ? '&' : '?'}token=${encodeURIComponent(token)}`;
    res.redirect(final);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
