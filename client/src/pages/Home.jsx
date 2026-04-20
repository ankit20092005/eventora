import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/axios';
import { FaCalendarAlt, FaMapMarkerAlt, FaSearch, FaRegClock, FaTicketAlt, FaShieldAlt } from 'react-icons/fa';

const Home = () => {
    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchEvents();
        }, 400); // 400ms debounce
        return () => clearTimeout(timeoutId);
    }, [search]);

    const fetchEvents = async () => {
        try {
            const { data } = await api.get(`/events?search=${search}`);
            setEvents(data);
        } catch (error) {
            console.error('Error fetching events:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        // (only className values changed)
        <div className="flex flex-col min-h-screen bg-gray-950 text-white px-4 sm:px-6 lg:px-8">

            {/* Hero Section */}
            <div className="relative rounded-3xl overflow-hidden mb-16 shadow-2xl border border-gray-800">
                <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=3000&auto=format&fit=crop')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>

                <div className="relative p-10 md:p-20 text-center flex flex-col items-center z-10">
                    <span className="bg-white/10 text-white backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6 border border-white/10">
                        Welcome to Eventora
                    </span>

                    <h1 className="text-4xl md:text-7xl font-extrabold mb-6 leading-tight tracking-tight">
                        Find Your Next <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                            Unforgettable
                        </span> Experience
                    </h1>

                    <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
                        Discover the best tech conferences, music festivals, and workshops near you.
                    </p>

                    <div className="w-full max-w-2xl mx-auto relative flex items-center group">
                        <FaSearch className="absolute left-6 text-gray-400 text-xl group-focus-within:text-white transition" />
                        <input
                            type="text"
                            placeholder="Search events..."
                            className="w-full pl-16 pr-6 py-5 rounded-full text-lg text-white bg-gray-900 border border-gray-800 focus:border-white focus:outline-none transition placeholder-gray-500"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                {[FaRegClock, FaTicketAlt, FaShieldAlt].map((Icon, i) => (
                    <div key={i} className="bg-gray-900 p-8 rounded-2xl border border-gray-800 flex flex-col items-center text-center hover:shadow-xl hover:-translate-y-1 transition duration-300">
                        <div className="w-16 h-16 bg-white text-black rounded-2xl flex items-center justify-center text-2xl mb-6">
                            <Icon />
                        </div>
                        <h3 className="text-xl font-bold mb-3">
                            {i === 0 ? 'Fast Booking' : i === 1 ? 'Seamless Access' : 'Secure Platform'}
                        </h3>
                        <p className="text-gray-400 text-sm">
                            {i === 0
                                ? 'Book tickets instantly with lightning-fast performance.'
                                : i === 1
                                ? 'Manage and access tickets easily from your dashboard.'
                                : 'Secure transactions with OTP-based verification.'}
                        </p>
                    </div>
                ))}
            </div>

            {/* Heading */}
            <div className="flex items-center justify-between mb-10 border-b border-gray-800 pb-4">
                <h2 className="text-3xl font-extrabold">Upcoming Events</h2>
                <div className="text-gray-400">{events.length} results</div>
            </div>

            {/* Events */}
            {loading ? (
                <div className="text-center py-20 text-xl font-semibold text-gray-400">Loading events...</div>
            ) : events.length === 0 ? (
                <div className="text-center py-20 text-xl text-gray-500">No events found.</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {events.map(event => (
                        <div key={event._id} className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition flex flex-col">
                            
                            <div className="h-48 overflow-hidden relative">
                                <img
                                    src={event.image || `https://source.unsplash.com/600x400/?${event.category},event`}
                                    alt={event.title}
                                    className="w-full h-full object-cover hover:scale-110 transition duration-500"
                                />

                                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur px-3 py-1 rounded-full text-sm font-semibold">
                                    {event.ticketPrice === 0 ? 'FREE' : `₹${event.ticketPrice}`}
                                </div>
                            </div>

                            <div className="p-6 flex flex-col flex-grow">
                                <div className="text-xs text-gray-400 uppercase mb-2">{event.category}</div>

                                <h2 className="text-xl font-bold mb-3">{event.title}</h2>

                                <div className="flex flex-col gap-2 text-gray-400 text-sm mb-4">
                                    <div className="flex items-center gap-2">
                                        <FaCalendarAlt />
                                        {new Date(event.date).toDateString()}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <FaMapMarkerAlt />
                                        {event.location}
                                    </div>
                                </div>

                                <div className="mt-auto">
                                    <div className="w-full bg-gray-800 rounded-full h-2 mb-2">
                                        <div
                                            className="bg-white h-2 rounded-full"
                                            style={{ width: `${(event.availableSeats / event.totalSeats) * 100}%` }}
                                        ></div>
                                    </div>

                                    <p className="text-xs text-gray-500 mb-4">
                                        {event.availableSeats} / {event.totalSeats} seats left
                                    </p>

                                    <Link
                                        to={`/events/${event._id}`}
                                        className="block w-full text-center bg-white text-black py-2 rounded-xl font-semibold hover:bg-gray-200 transition"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Footer */}
            <footer className="mt-20 pt-12 border-t border-gray-800 text-center">
                <div className="flex justify-center items-center gap-2 mb-4">
                    <FaTicketAlt className="text-white text-2xl" />
                    <span className="text-xl font-bold">Eventora</span>
                </div>

                <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">
                    Discover and manage amazing events with ease.
                </p>

                <div className="text-xs text-gray-600">
                    © {new Date().getFullYear()} Eventora
                </div>
            </footer>
        </div>
    );
};

export default Home;