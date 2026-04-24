const { drizzle } = require('drizzle-orm/postgres-js');
const postgres = require('postgres');

const connectionString = process.env.DATABASE_URL;
const client = postgres(connectionString);
const db = drizzle(client);

const { emailTemplates } = require('./src/lib/db/schema');

const templates = [
  {
    name: 'Email Verification',
    subject: 'Verify Your Email Address',
    bodyHtml: '<div style="font-family: Arial, sans-serif; background-color: #f9fafb; padding: 20px;"><div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 40px; border-radius: 8px;"><h1 style="color: #111827;">Verify Your Email</h1><p>Hi {{firstName}},</p><p>Thank you for signing up! Click below to verify your email:</p><div style="text-align: center; margin: 30px 0;"><a href="{{verifyUrl}}" style="background-color: #3b82f6; color: white; padding: 12px 30px; border-radius: 6px; text-decoration: none; display: inline-block; font-weight: bold;">Verify Email</a></div><p style="font-size: 12px; color: #6b7280;">This link expires in 24 hours.</p></div></div>',
    type: 'verification',
  },
  {
    name: 'Welcome Email',
    subject: 'Welcome to LeanOS!',
    bodyHtml: '<div style="font-family: Arial, sans-serif; background-color: #f9fafb; padding: 20px;"><div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 40px; border-radius: 8px;"><h1 style="color: #111827;">Welcome to LeanOS!</h1><p>Hi {{firstName}},</p><p>Your account has been created successfully. You can now log in and start exploring.</p><div style="text-align: center; margin: 30px 0;"><a href="{{loginUrl}}" style="background-color: #3b82f6; color: white; padding: 12px 30px; border-radius: 6px; text-decoration: none; display: inline-block; font-weight: bold;">Go to Dashboard</a></div></div></div>',
    type: 'welcome',
  },
  {
    name: 'Password Reset',
    subject: 'Reset Your Password',
    bodyHtml: '<div style="font-family: Arial, sans-serif; background-color: #f9fafb; padding: 20px;"><div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 40px; border-radius: 8px;"><h1 style="color: #111827;">Reset Your Password</h1><p>Hi {{firstName}},</p><p>Click the link below to reset your password:</p><div style="text-align: center; margin: 30px 0;"><a href="{{resetUrl}}" style="background-color: #3b82f6; color: white; padding: 12px 30px; border-radius: 6px; text-decoration: none; display: inline-block; font-weight: bold;">Reset Password</a></div><p style="font-size: 12px; color: #6b7280;">This link expires in 1 hour. If you didn\'t request this, ignore this email.</p></div></div>',
    type: 'password_reset',
  },
  {
    name: 'Purchase Confirmation',
    subject: 'Your Purchase Confirmation',
    bodyHtml: '<div style="font-family: Arial, sans-serif; background-color: #f9fafb; padding: 20px;"><div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 40px; border-radius: 8px;"><h1 style="color: #111827;">Purchase Confirmed!</h1><p>Hi {{firstName}},</p><p>Thank you for your purchase of <strong>{{productName}}</strong>.</p><p style="border: 1px solid #e5e7eb; padding: 15px; border-radius: 6px; background-color: #f3f4f6;"><strong>Amount:</strong> {{amount}} {{currency}}<br><strong>Date:</strong> {{date}}</p><p>Your access details have been sent to {{email}}. Check your email for further instructions.</p></div></div>',
    type: 'purchase',
  },
];

(async () => {
  try {
    for (const template of templates) {
      await db.insert(emailTemplates).values(template);
      console.log(`Created template: ${template.name}`);
    }
    console.log('\nAll templates created successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error creating templates:', error);
    process.exit(1);
  }
})();
