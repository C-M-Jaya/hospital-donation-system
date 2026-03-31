const express = require('express');
const {
  createCampaign,
  getAllCampaigns,
  getCampaignById,
  updateCampaign
} = require('../controllers/campaignController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', getAllCampaigns);
router.get('/:id', getCampaignById);
router.post('/', protect, authorize('hospital', 'admin'), createCampaign);
router.put('/:id', protect, authorize('hospital', 'admin'), updateCampaign);

module.exports = router;