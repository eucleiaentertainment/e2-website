import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const { email, query } = await request.json();

    if (!email || !query) {
      return NextResponse.json(
        { success: false, message: 'Both email and query are required.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Invalid email address.' },
        { status: 400 }
      );
    }

    const host = process.env.SMTP_HOST || 'smtp-relay.brevo.com';
    const port = Number(process.env.SMTP_PORT) || 587;
    const secure = process.env.SMTP_SECURE === 'true' || port === 465;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASSWORD;
    const receiver = process.env.CONTACT_RECEIVER_EMAIL || 'itsmejv2006@gmail.com';
    const fromEmail = process.env.SMTP_FROM_EMAIL || user;

    if (!user || !pass) {
      console.warn('SMTP credentials not configured in environment variables.');
      return NextResponse.json(
        {
          success: false,
          message: 'Email service is not configured yet. Please configure SMTP credentials in .env.local.'
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: {
        user,
        pass,
      },
    });

    const sanitizedQuery = query
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');

    const formattedDate = new Date().toLocaleString('en-US', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'full',
      timeStyle: 'short',
    });

    const mailOptions = {
      from: `"Eucleia Entertainment" <${fromEmail}>`,
      to: receiver,
      replyTo: email,
      subject: `[Contact Form] New Inquiry from ${email}`,
      text: `EUCLEIA ENTERTAINMENT - NEW CONTACT INQUIRY\n\nSender: ${email}\nDate: ${formattedDate} (IST)\n\nMessage:\n${query}\n\n---\nReply directly to this email to contact the sender.`,
      html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New Contact Inquiry</title>
        </head>
        <body style="margin: 0; padding: 0; background-color: #08090c; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
          <!-- Preheader Text (Visible in email preview) -->
          <div style="display: none; font-size: 1px; color: #08090c; line-height: 1px; max-height: 0px; max-width: 0px; opacity: 0; overflow: hidden;">
            New message from ${email} via Eucleia Entertainment website contact form.
          </div>

          <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #08090c; padding: 40px 16px;">
            <tr>
              <td align="center">
                <!-- Main Container -->
                <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #121318; border-radius: 12px; border: 1px solid #222530; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
                  
                  <!-- Top Gold Accent Line -->
                  <tr>
                    <td height="4" style="background: linear-gradient(90deg, #FFD600 0%, #FFA000 100%); background-color: #FFD600;"></td>
                  </tr>

                  <!-- Header -->
                  <tr>
                    <td style="padding: 32px 36px 24px 36px; border-bottom: 1px solid #1f222c;">
                      <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                        <tr>
                          <td>
                            <h1 style="margin: 0; font-size: 18px; font-weight: 800; letter-spacing: 2px; color: #FFD600; text-transform: uppercase;">
                              EUCLEIA ENTERTAINMENT
                            </h1>
                            <p style="margin: 4px 0 0 0; font-size: 13px; color: #8a8f9d; letter-spacing: 0.5px;">
                              Website Contact Portal
                            </p>
                          </td>
                          <td align="right">
                            <span style="display: inline-block; background-color: rgba(255, 214, 0, 0.12); color: #FFD600; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; padding: 6px 12px; border-radius: 20px; border: 1px solid rgba(255, 214, 0, 0.3);">
                              New Inquiry
                            </span>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <!-- Body Content -->
                  <tr>
                    <td style="padding: 32px 36px;">
                      
                      <!-- Sender Details Card -->
                      <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #181a22; border-radius: 8px; border: 1px solid #262936; margin-bottom: 24px;">
                        <tr>
                          <td style="padding: 16px 20px;">
                            <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                              <tr>
                                <td width="35%" style="font-size: 12px; font-weight: 600; color: #8a8f9d; text-transform: uppercase; letter-spacing: 0.5px; padding-bottom: 8px;">
                                  From
                                </td>
                                <td style="font-size: 14px; font-weight: 600; color: #ffffff; padding-bottom: 8px;">
                                  <a href="mailto:${email}" style="color: #FFD600; text-decoration: none;">${email}</a>
                                </td>
                              </tr>
                              <tr>
                                <td width="35%" style="font-size: 12px; font-weight: 600; color: #8a8f9d; text-transform: uppercase; letter-spacing: 0.5px;">
                                  Received
                                </td>
                                <td style="font-size: 13px; color: #cfd3dc;">
                                  ${formattedDate}
                                </td>
                              </tr>
                            </table>
                          </td>
                        </tr>
                      </table>

                      <!-- Message Section -->
                      <div style="margin-bottom: 12px;">
                        <span style="font-size: 12px; font-weight: 700; color: #8a8f9d; text-transform: uppercase; letter-spacing: 1px;">
                          Message Content
                        </span>
                      </div>

                      <div style="background-color: #181a22; border-left: 4px solid #FFD600; border-radius: 0 8px 8px 0; border-top: 1px solid #262936; border-right: 1px solid #262936; border-bottom: 1px solid #262936; padding: 20px; margin-bottom: 28px;">
                        <p style="margin: 0; font-size: 14px; line-height: 1.7; color: #e4e7ec; white-space: pre-wrap; font-family: inherit;">${sanitizedQuery}</p>
                      </div>

                      <!-- Action Button -->
                      <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                        <tr>
                          <td align="center">
                            <a href="mailto:${email}?subject=Re:%20Inquiry%20to%20Eucleia%20Entertainment" style="display: inline-block; background-color: #FFD600; color: #000000; font-size: 14px; font-weight: 700; letter-spacing: 0.5px; text-decoration: none; padding: 12px 28px; border-radius: 6px; box-shadow: 0 4px 14px rgba(255, 214, 0, 0.3);">
                              Reply Directly to Sender
                            </a>
                          </td>
                        </tr>
                      </table>

                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td style="padding: 24px 36px; background-color: #0d0e12; border-top: 1px solid #1f222c; text-align: center;">
                      <p style="margin: 0 0 6px 0; font-size: 12px; color: #686e7d;">
                        This notification was sent automatically from your website's contact form.
                      </p>
                      <p style="margin: 0; font-size: 11px; color: #4b5160;">
                        © ${new Date().getFullYear()} Eucleia Entertainment. All rights reserved.
                      </p>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Contact form email sent successfully:', info.messageId);

    return NextResponse.json(
      { success: true, message: 'Your message has been sent successfully!' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Failed to send contact email:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}
