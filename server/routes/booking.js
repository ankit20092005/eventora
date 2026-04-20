const express = require('express');
const router = express.Router();

const { protect, admin } = require('../middleware/auth');

const {
  bookEvent,
  sendBookingOTP,
  getMyBookings,
  confirmBooking,
  cancelBooking,
  getAllBookings
} = require('../controllers/bookingController');

// USER
router.post('/', protect, bookEvent);
router.post('/send-otp', protect, sendBookingOTP);
router.get('/my', protect, getMyBookings);

// ADMIN
router.get('/', protect, admin, getAllBookings);
router.put('/:id/confirm', protect, admin, confirmBooking);

// USER
router.delete('/:id', protect, cancelBooking);

module.exports = router;