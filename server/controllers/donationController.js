const Donation = require('../models/Donation');
const Campaign = require('../models/Campaign');
const User = require('../models/User');

// Create Donation
exports.createDonation = async (req, res) => {
  try {
    const { campaignId, amount, paymentMethod, donorName, message, isAnonymous } = req.body;

    const campaign = await Campaign.findById(campaignId);
    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }

    const transactionId = `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    let donorEmail = req.user.email;
    if (!donorEmail) {
      const donor = await User.findById(req.user.id).select('email');
      donorEmail = donor?.email;
    }

    const donation = await Donation.create({
      donorId: req.user.id,
      campaignId,
      hospitalId: campaign.hospitalId,
      amount,
      paymentMethod,
      transactionId,
      donorName,
      donorEmail,
      message,
      isAnonymous,
      status: 'completed'
    });

    // Update campaign
    campaign.currentAmount += amount;
    campaign.donorCount += 1;
    
    if (campaign.currentAmount >= campaign.goalAmount) {
      campaign.status = 'completed';
    }
    
    await campaign.save();

    res.status(201).json({
      success: true,
      data: donation,
      transactionId
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get User Donations
exports.getUserDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ donorId: req.user.id })
      .populate('campaignId', 'title')
      .populate('hospitalId', 'hospitalName')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: donations.length,
      data: donations
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Campaign Donations
exports.getCampaignDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ campaignId: req.params.campaignId })
      .populate('donorId', 'name')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: donations.length,
      data: donations
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};