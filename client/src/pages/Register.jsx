import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [otp, setOtp] = useState('');
    const [showOTP, setShowOTP] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { register, verifyOTP } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            if (!showOTP) {
                await register(name, email, password);
                setShowOTP(true);
            } else {
                await verifyOTP(email, otp);
                navigate('/dashboard');
            }
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4">

            <div className="w-full max-w-md bg-gray-900 p-8 rounded-2xl shadow-2xl border border-gray-800">

                {/* Heading */}
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-extrabold text-white mb-2">
                        Create Account
                    </h2>
                    <p className="text-gray-400">
                        Join Eventora today
                    </p>
                </div>

                {/* Error */}
                {error && (
                    <div className="bg-red-500/10 text-red-400 p-3 rounded-lg mb-6 text-center border border-red-500/20">
                        {error}
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">

                    {!showOTP ? (
                        <>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-4 py-3 rounded-xl bg-gray-950 border border-gray-700 text-white focus:border-white outline-none transition"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-2">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    required
                                    className="w-full px-4 py-3 rounded-xl bg-gray-950 border border-gray-700 text-white focus:border-white outline-none transition"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-2">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    required
                                    className="w-full px-4 py-3 rounded-xl bg-gray-950 border border-gray-700 text-white focus:border-white outline-none transition"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </>
                    ) : (
                        <div>
                            <p className="text-sm text-green-400 bg-green-500/10 p-3 mb-4 rounded border border-green-500/20 text-center">
                                OTP sent to your email. Verify your account.
                            </p>

                            <label className="block text-sm text-gray-400 mb-2">
                                Verification Code (OTP)
                            </label>

                            <input
                                type="text"
                                required
                                placeholder="6-digit code"
                                className="w-full px-4 py-3 rounded-xl bg-gray-950 border border-gray-700 text-white text-center text-lg tracking-widest focus:border-white outline-none transition"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                maxLength="6"
                            />
                        </div>
                    )}

                    {/* Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-gray-200 transition duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 mt-4"
                    >
                        {loading
                            ? 'Processing...'
                            : showOTP
                            ? 'Verify & Complete'
                            : 'Sign Up'}
                    </button>
                </form>

                {/* Footer */}
                {!showOTP && (
                    <p className="text-center mt-6 text-gray-400">
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            className="text-white font-semibold hover:underline"
                        >
                            Sign in
                        </Link>
                    </p>
                )}
            </div>
        </div>
    );
};

export default Register;