// studentRoutes.js
const express = require('express');
const router = express.Router();

// Example route
router.get('/', (req, res) => {
  res.json({ data: [] });
});

module.exports = router; // ✅ Must export the router
