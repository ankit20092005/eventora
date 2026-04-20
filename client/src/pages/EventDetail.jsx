import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/axios';
import { AuthContext } from '../context/AuthContext';
import { FaCalendarAlt, FaMapMarkerAlt, FaChair, FaMoneyBillWave } from 'react-icons/fa';

const EventDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingLoading, setBookingLoading] = useState(false);
    const [otp, setOtp] = useState('');
    const [showOTP, setShowOTP] = useState(false);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const { data } = await api.get(`/events/${id}`);
                setEvent(data);
            } catch (err) {
                setError('Failed to load event details.');
            } finally {
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id]);

    const handleBooking = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        setBookingLoading(true);
        setError('');
        setSuccessMsg('');

        try {
            if (!showOTP) {
                await api.post('/booking/send-otp');
                setShowOTP(true);
                setSuccessMsg('OTP sent to your email.');
            } else {
                await api.post('/booking', { eventId: event._id, otp });
                setSuccessMsg('Booking requested!');
                setShowOTP(false);
                setEvent({ ...event, availableSeats: event.availableSeats - 1 });
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Booking failed');
        } finally {
            setBookingLoading(false);
        }
    };

    if (loading) return <div className="text-center py-20 text-xl text-gray-400">Loading...</div>;
    if (error && !event) return <div className="text-center py-20 text-xl text-red-500">{error}</div>;

    const isSoldOut = event.availableSeats <= 0;

    return (
        <div className="max-w-6xl mx-auto mt-10 px-4 text-white">

            <div className="bg-gray-900 rounded-3xl overflow-hidden shadow-2xl border border-gray-800">

                {/* Image */}
                {event.imageUrl ? (
                    <img src={event.imageUrl} className="w-full h-80 object-cover" />
                ) : (
                    <div className="w-full h-64 bg-gray-800 flex items-center justify-center text-gray-500 text-4xl font-bold">
                        {event.category}
                    </div>
                )}

                <div className="p-8 md:p-12 flex flex-col md:flex-row gap-10">

                    {/* Left */}
                    <div className="flex-1">
                        <span className="bg-white/10 px-3 py-1 rounded-full text-xs uppercase tracking-widest border border-white/10">
                            {event.category}
                        </span>

                        <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-4">
                            {event.title}
                        </h1>

                        <p className="text-gray-400 text-lg leading-relaxed mb-6">
                            {event.description}
                        </p>
                    </div>

                    {/* Right Card */}
                    <div className="bg-gray-950 p-6 rounded-2xl border border-gray-800 w-full md:w-[350px] shadow-lg">

                        <h3 className="text-xl font-bold mb-6">Booking Details</h3>

                        <div className="space-y-5 mb-8">

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center">
                                    <FaMoneyBillWave />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 uppercase">Price</p>
                                    <p className="font-bold">
                                        {event.ticketPrice === 0 ? 'FREE' : `₹${event.ticketPrice}`}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center">
                                    <FaChair />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 uppercase">Seats</p>
                                    <p className={`font-bold ${event.availableSeats < 10 ? 'text-orange-400' : ''}`}>
                                        {event.availableSeats} / {event.totalSeats}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center">
                                    <FaCalendarAlt />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 uppercase">Date</p>
                                    <p>{new Date(event.date).toDateString()}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center">
                                    <FaMapMarkerAlt />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 uppercase">Location</p>
                                    <p>{event.location}</p>
                                </div>
                            </div>
                        </div>

                        {/* OTP */}
                        {showOTP && (
                            <input
                                type="text"
                                placeholder="Enter OTP"
                                className="w-full mb-4 px-4 py-3 rounded-xl bg-gray-900 border border-gray-700 text-center text-lg tracking-widest focus:border-white outline-none"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                maxLength="6"
                            />
                        )}

                        {/* Button */}
                        <button
                            onClick={handleBooking}
                            disabled={isSoldOut || bookingLoading || (showOTP && !otp)}
                            className={`w-full py-4 rounded-xl font-bold transition ${
                                isSoldOut
                                    ? 'bg-gray-700 text-gray-400'
                                    : 'bg-white text-black hover:bg-gray-200 hover:scale-[1.02]'
                            }`}
                        >
                            {bookingLoading
                                ? 'Processing...'
                                : showOTP
                                ? 'Verify OTP'
                                : isSoldOut
                                ? 'Sold Out'
                                : 'Book Now'}
                        </button>

                        {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
                        {successMsg && <p className="text-green-400 mt-4 text-center">{successMsg}</p>}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default EventDetail;