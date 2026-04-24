import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { emailTemplates } from "@/lib/db/schema";

export async function GET() {
  try {
    const result = await db
      .insert(emailTemplates)
      .values({
        name: "Purchase Confirmation",
        subject: "Thank You For Your Purchase - {productName}",
        bodyHtml: `<html>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
  <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
    <h1 style="color: #0f172a; margin-bottom: 10px;">Thank You Warmly From Us!</h1>
    <p style="font-size: 16px; margin: 20px 0;">Dear {firstName},</p>

    <p style="margin: 15px 0;">We are delighted to confirm your purchase and grateful for your trust in us. Your order has been successfully processed!</p>

    <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 25px 0;">
      <h3 style="color: #0f172a; margin-top: 0;">Order Details</h3>
      <table style="width: 100%; border-collapse: collapse;">
        <tr style="border-bottom: 1px solid #ddd;">
          <td style="padding: 10px 0;"><strong>Product:</strong></td>
          <td style="padding: 10px 0; text-align: right;">{productName}</td>
        </tr>
        <tr style="border-bottom: 1px solid #ddd;">
          <td style="padding: 10px 0;"><strong>Amount:</strong></td>
          <td style="padding: 10px 0; text-align: right;">{amount} {currency}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0;"><strong>Date:</strong></td>
          <td style="padding: 10px 0; text-align: right;">{date}</td>
        </tr>
      </table>
    </div>

    <p style="margin: 20px 0;">Your purchase is now available in your dashboard. You can access it anytime by logging into your account.</p>

    <p style="margin: 20px 0;">We truly appreciate your support and look forward to serving you. If you have any questions or need assistance, please don't hesitate to reach out to us.</p>

    <div style="text-align: center; margin: 30px 0;">
      <a href="{baseUrl}/dashboard" style="display: inline-block; padding: 12px 30px; background-color: #0f172a; color: white; text-decoration: none; border-radius: 6px; font-weight: bold;">View Your Dashboard</a>
    </div>

    <p style="margin-top: 30px; color: #666; font-size: 14px;">Warm regards,<br/>The LeanOS Team</p>
  </div>
</body>
</html>`,
        type: "purchase",
      })
      .returning();

    return NextResponse.json({
      success: true,
      message: "Purchase template created",
      template: result[0],
    });
  } catch (error) {
    console.error("Error creating template:", error);
    return NextResponse.json(
      { error: "Failed to create template", details: String(error) },
      { status: 500 }
    );
  }
}
