const Booking = require('../models/Booking');
const OTP = require('../models/OTP');
const Event = require('../models/Event');
const { sendOtpEmail, sendBookingEmail } = require('../utils/email');

const generateOtp = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

// SEND OTP
exports.sendBookingOTP = async (req, res) => {
    try {
        const otp = generateOtp();

        await OTP.findOneAndDelete({
            email: req.user.email,
            action: 'event_booking'
        });

        await OTP.create({
            email: req.user.email,
            otp,
            action: 'event_booking'
        });

        await sendOtpEmail(req.user.email, otp, 'event_booking');

        res.json({ message: 'OTP sent to email' });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// BOOK EVENT
exports.bookEvent = async (req, res) => {
    try {
        const { eventId, otp } = req.body;

        const otpRecord = await OTP.findOne({
            email: req.user.email,
            otp,
            action: 'event_booking'
        });

        if (!otpRecord) {
            return res.status(400).json({ error: 'Invalid or expired OTP' });
        }

        const event = await Event.findById(eventId);

        if (!event) {
            return res.status(404).json({ error: 'Event not found' });
        }

        if (event.availableSeats <= 0) {
            return res.status(400).json({ error: 'No seats available' });
        }

        const existingBooking = await Booking.findOne({
            userId: req.user._id,
            eventId
        });

        if (existingBooking) {
            return res.status(400).json({
                error: 'You have already booked this event'
            });
        }

        await Booking.create({
            userId: req.user._id,
            eventId,
            status: 'pending',
            paymentStatus: 'non_paid',
            amount: event.ticketPrice
        });

        await OTP.deleteMany({
            email: req.user.email,
            action: 'event_booking'
        });

        res.status(201).json({
            message: 'Booking created. Please verify.'
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// CONFIRM BOOKING
exports.confirmBooking = async (req, res) => {
    try {
        const { paymentStatus } = req.body;

        if (!['paid', 'non_paid'].includes(paymentStatus)) {
            return res.status(400).json({ error: 'Invalid payment status' });
        }

        const booking = await Booking.findById(req.params.id).populate('eventId');

        if (!booking) {
            return res.status(404).json({ error: 'Booking not found' });
        }

        if (booking.status === 'confirmed') {
            return res.status(400).json({
                error: 'Booking already confirmed'
            });
        }

        const event = await Event.findById(booking.eventId._id);

        if (event.availableSeats <= 0) {
            return res.status(400).json({ error: 'No seats available' });
        }

        booking.status = 'confirmed';
        booking.paymentStatus = paymentStatus;

        await booking.save();

        event.availableSeats -= 1;
        await event.save();

        await sendBookingEmail(
            req.user.email,
            req.user.name,
            event.title
        );

        res.json({ message: 'Booking confirmed' });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET MY BOOKINGS
exports.getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({
            userId: req.user._id
        }).populate('eventId');

        res.json(bookings);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// CANCEL BOOKING
exports.cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ error: 'Booking not found' });
        }

        if (booking.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        if (booking.status === 'confirmed') {
            const event = await Event.findById(booking.eventId);
            event.availableSeats += 1;
            await event.save();
        }

        await booking.deleteOne();

        res.json({ message: 'Booking cancelled' });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET ALL BOOKINGS (ADMIN)
exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('eventId')
            .populate('userId', 'name email');

        res.json(bookings);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET ALL BOOKINGS (ADMIN)
exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('eventId')
            .populate('userId', 'name email');

        res.json(bookings);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};