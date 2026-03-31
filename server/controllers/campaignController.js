const Campaign = require('../models/Campaign');
const Hospital = require('../models/Hospital');

// Create Campaign
exports.createCampaign = async (req, res) => {
  try {
    const { title, description, category, goalAmount, startDate, endDate } = req.body;

    // Get hospital ID from hospital doc
    const hospital = await Hospital.findOne({ userId: req.user.id });

    if (!hospital) {
      return res.status(404).json({ success: false, message: 'Hospital not found' });
    }

    const campaign = await Campaign.create({
      hospitalId: hospital._id,
      title,
      description,
      category,
      goalAmount,
      startDate,
      endDate
    });

    res.status(201).json({
      success: true,
      data: campaign
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get All Campaigns
exports.getAllCampaigns = async (req, res) => {
  try {
    const campaigns = await Campaign.find({ status: 'active' })
      .populate('hospitalId', 'hospitalName')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: campaigns.length,
      data: campaigns
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Campaign by ID
exports.getCampaignById = async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id)
      .populate('hospitalId');

    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }

    res.status(200).json({
      success: true,
      data: campaign
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Campaign
exports.updateCampaign = async (req, res) => {
  try {
    let campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }

    // Verify hospital ownership (admins may update any campaign)
    if (req.user.role !== 'admin') {
      const hospital = await Hospital.findOne({ userId: req.user.id });
      if (
        !hospital ||
        campaign.hospitalId.toString() !== hospital._id.toString()
      ) {
        return res.status(403).json({ success: false, message: 'Not authorized' });
      }
    }

    campaign = await Campaign.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: campaign
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};