const express = require('express');
const {
  createDonation,
  getUserDonations,
  getCampaignDonations
} = require('../controllers/donationController');
const { protect } = require('../middleware/auth');
const { validateDonation } = require('../middleware/validation');

const router = express.Router();

router.post('/', protect, validateDonation, createDonation);
router.get('/user', protect, getUserDonations);
router.get('/campaign/:campaignId', getCampaignDonations);

module.exports = router;