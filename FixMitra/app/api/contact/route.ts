import nodemailer from 'nodemailer';
import { NextRequest, NextResponse } from 'next/server';

// Configure your email service
// For production, use environment variables
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'localhost',
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: process.env.EMAIL_SECURE === 'true',
  auth: process.env.EMAIL_USER ? {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  } : undefined,
});

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, service, deviceType, message } = await request.json();

    // Validate input
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Email content
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'noreply@fixmitra.com',
      to: process.env.EMAIL_TO || 'support@fixmitra.com',
      subject: `New Service Request from ${name}`,
      html: `
        <h2>New Service Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Service Type:</strong> ${service || 'Not specified'}</p>
        <p><strong>Device Type:</strong> ${deviceType || 'Not specified'}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
      replyTo: email,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    // Send confirmation email to user
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'noreply@fixmitra.com',
      to: email,
      subject: 'FixMitra - We received your request',
      html: `
        <h2>Thank you for choosing FixMitra!</h2>
        <p>Hi ${name},</p>
        <p>We have received your service request and will get back to you within 24 hours.</p>
        <p><strong>Your Details:</strong></p>
        <ul>
          <li>Service: ${service || 'General Inquiry'}</li>
          <li>Device: ${deviceType || 'Not specified'}</li>
        </ul>
        <p>If you have any urgent questions, please call us at +91 1234 567890</p>
        <p>Best regards,<br>FixMitra Team</p>
      `,
    });

    return NextResponse.json(
      { success: true, message: 'Email sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Email error:', error);
    return NextResponse.json(
      { error: 'Failed to send email', details: String(error) },
      { status: 500 }
    );
  }
}
