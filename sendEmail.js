import fs from 'fs';
import nodemailer from 'nodemailer';

const recipientEmail = process.argv[2] || 'for.photos.only001@gmail.com';

// Read the HTML file directly from disk
const htmlContent = fs.readFileSync('./template.html', 'utf8');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'shamiltp073@gmail.com',
    pass: 'add password here',
  },
});

async function sendMail() {
  try {
    const info = await transporter.sendMail({
      from: '"Shamil" <shamiltp073@gmail.com>',
      to: recipientEmail,
      subject: 'Test MJML Email - CLI Compiled',
      html: htmlContent,
    });

    console.log('✅ Email sent successfully!');
    console.log('Message ID:', info.messageId);
  } catch (error) {
    console.error('❌ Error sending email:', error);
  }
}

sendMail();