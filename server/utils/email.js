const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
dotenv.config();

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// ✅ OTP EMAIL FUNCTION
exports.sendOtpEmail = async (email, otp, type) => {
    try {
        const title = type === 'account_verification'
            ? 'Verify Your Eventora Account'
            : 'Eventora Booking Verification';

        const messageText = type === 'account_verification'
            ? 'Please use the following OTP to verify your new Eventora account.'
            : 'Please use the following OTP to verify and confirm your event booking.';

        const htmlContent = `
        <div style="font-family: Arial, sans-serif; background:#f4f4f4; padding:20px;">
            <div style="max-width:600px; margin:auto; background:#ffffff; border-radius:8px;">
                
                <div style="background:#4f46e5; color:#fff; text-align:center; padding:20px; font-size:22px; font-weight:bold;">
                    Eventora
                </div>

                <div style="padding:30px; color:#333;">
                    <h2>${title}</h2>
                    <p>Hi there,</p>

                    <p>${messageText}</p>

                    <div style="text-align:center; margin:25px 0;">
                        <span style="font-size:28px; letter-spacing:5px; background:#f3f4f6; padding:12px 24px; border-radius:6px; font-weight:bold;">
                            ${otp}
                        </span>
                    </div>

                    <p>This OTP is valid for <strong>10 minutes</strong>.</p>

                    <p style="font-size:13px; color:#777;">
                        Do not share this code with anyone.
                    </p>

                    <p>Thanks,<br/>Team Eventora</p>
                </div>

                <div style="background:#f9fafb; text-align:center; padding:15px; font-size:12px; color:#777;">
                    © 2026 Eventora
                </div>
            </div>
        </div>
        `;

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: title,
            text: `Your OTP code is: ${otp}`,
            html: htmlContent
        };

        await transporter.sendMail(mailOptions);
        console.log(`OTP email sent to ${email}`);
    } catch (error) {
        console.error(`Error sending OTP email:`, error);
    }
};


// ✅ BOOKING EMAIL FUNCTION (NEW)
exports.sendBookingEmail = async (userEmail, userName, eventTitle) => {
    try {
        const htmlContent = `
        <div style="font-family: Arial, sans-serif; background:#f4f4f4; padding:20px;">
            <div style="max-width:600px; margin:auto; background:#ffffff; border-radius:8px;">
                
                <div style="background:#10b981; color:#fff; text-align:center; padding:20px; font-size:22px; font-weight:bold;">
                    Eventora
                </div>

                <div style="padding:30px; color:#333;">
                    <h2>🎉 Booking Confirmed</h2>

                    <p>Hi ${userName},</p>

                    <p>
                        Your booking for the event 
                        <strong>${eventTitle}</strong> 
                        has been successfully confirmed.
                    </p>

                    <div style="margin:25px 0; padding:15px; background:#ecfdf5; border-radius:6px; text-align:center;">
                        <strong style="font-size:18px;">You're all set! ✅</strong>
                    </div>

                    <p>We look forward to seeing you at the event.</p>

                    <p>Thanks,<br/>Team Eventora</p>
                </div>

                <div style="background:#f9fafb; text-align:center; padding:15px; font-size:12px; color:#777;">
                    © 2026 Eventora
                </div>
            </div>
        </div>
        `;

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: userEmail,
            subject: `Booking Confirmed: ${eventTitle}`,
            text: `Hi ${userName}, your booking for ${eventTitle} is confirmed.`,
            html: htmlContent
        };

        await transporter.sendMail(mailOptions);
        console.log(`Booking email sent to ${userEmail}`);
    } catch (error) {
        console.error(`Error sending booking email:`, error);
    }
};