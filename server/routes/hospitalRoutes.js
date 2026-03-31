const express = require('express');
const {
  createHospitalProfile,
  getHospitals,
  getMyHospital,
  getPendingHospitals,
  approveHospital
} = require('../controllers/hospitalController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', getHospitals);
router.post(
  '/profile',
  protect,
  authorize('hospital'),
  createHospitalProfile
);
router.get('/me', protect, authorize('hospital'), getMyHospital);
router.get(
  '/pending',
  protect,
  authorize('admin'),
  getPendingHospitals
);
router.put(
  '/:id/approve',
  protect,
  authorize('admin'),
  approveHospital
);

module.exports = router;
