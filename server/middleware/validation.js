const { PAYMENT_METHODS } = require('../config/constants');

exports.validateRegister = (req, res, next) => {
  const { name, email, password, phone } = req.body;
  if (!name || !email || !password || !phone) {
    return res.status(400).json({
      success: false,
      message: 'Please provide name, email, password, and phone'
    });
  }
  next();
};

exports.validateDonation = (req, res, next) => {
  const { campaignId, amount, paymentMethod } = req.body;
  if (!campaignId || amount == null || !paymentMethod) {
    return res.status(400).json({
      success: false,
      message: 'Please provide campaignId, amount, and paymentMethod'
    });
  }
  if (!PAYMENT_METHODS.includes(paymentMethod)) {
    return res.status(400).json({
      success: false,
      message: `paymentMethod must be one of: ${PAYMENT_METHODS.join(', ')}`
    });
  }
  next();
};
