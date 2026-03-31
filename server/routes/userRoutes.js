const express = require('express');
const {
  getUsers,
  getUserById,
  updateProfile,
  verifyUser
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.put('/profile', protect, updateProfile);
router.get('/', protect, authorize('admin'), getUsers);
router.get('/:id', protect, authorize('admin'), getUserById);
router.put('/:id/verify', protect, authorize('admin'), verifyUser);

module.exports = router;
