const express = require('express');
const router = express.Router();

// Calculate shipping based on zone
router.post('/calculate-shipping', (req, res) => {
  const { zone, weight } = req.body;
  let shippingCost = 0;
  
  if (zone === 'dhaka') {
    shippingCost = 80 + (weight > 1 ? (weight - 1) * 10 : 0);
  } else {
    shippingCost = 150 + (weight > 1 ? (weight - 1) * 15 : 0);
  }
  
  res.json({ shippingCost });
});

// Process payment (Mock)
router.post('/payment', (req, res) => {
  const { method, amount } = req.body;
  
  // Mock payment processing
  const paymentData = {
    method,
    amount,
    status: 'completed',
    transactionId: 'TXN-' + Date.now(),
    qrCode: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${method}-${amount}`
  };
  
  res.json(paymentData);
});

module.exports = router;
