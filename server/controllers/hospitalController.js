const Hospital = require('../models/Hospital');

exports.createHospitalProfile = async (req, res) => {
  try {
    const existing = await Hospital.findOne({ userId: req.user.id });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'Hospital profile already exists for this account'
      });
    }

    const {
      hospitalName,
      registrationNumber,
      description,
      website,
      contactPerson,
      department,
      totalBeds,
      specializations
    } = req.body;

    if (!hospitalName || !registrationNumber) {
      return res.status(400).json({
        success: false,
        message: 'hospitalName and registrationNumber are required'
      });
    }

    const hospital = await Hospital.create({
      userId: req.user.id,
      hospitalName,
      registrationNumber,
      description,
      website,
      contactPerson,
      department,
      totalBeds,
      specializations: specializations || []
    });

    res.status(201).json({ success: true, data: hospital });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getHospitals = async (req, res) => {
  try {
    const hospitals = await Hospital.find({ isApproved: true }).sort({
      createdAt: -1
    });
    res.status(200).json({
      success: true,
      count: hospitals.length,
      data: hospitals
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getMyHospital = async (req, res) => {
  try {
    const hospital = await Hospital.findOne({ userId: req.user.id });
    if (!hospital) {
      return res.status(404).json({ success: false, message: 'Hospital not found' });
    }
    res.status(200).json({ success: true, data: hospital });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getPendingHospitals = async (req, res) => {
  try {
    const hospitals = await Hospital.find({ isApproved: false }).sort({
      createdAt: -1
    });
    res.status(200).json({
      success: true,
      count: hospitals.length,
      data: hospitals
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.approveHospital = async (req, res) => {
  try {
    const hospital = await Hospital.findByIdAndUpdate(
      req.params.id,
      { isApproved: true },
      { new: true }
    );

    if (!hospital) {
      return res.status(404).json({ success: false, message: 'Hospital not found' });
    }

    res.status(200).json({ success: true, data: hospital });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
