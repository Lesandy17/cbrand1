import { NextResponse } from "next/server"
// @ts-ignore
import nodemailer from "nodemailer"

export async function GET() {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_PASS,
    },
  })

  const mailOptions = {
    from: `Reptile Factory Orders <${process.env.GMAIL_USER}>`,
    to: "reptilefactory0@gmail.com",
    subject: "Test Email from Reptile Factory",
    html: `<h2>This is a test email from your Next.js app!</h2><p>If you see this, your email setup is working.</p>`
  }

  try {
    await transporter.sendMail(mailOptions)
    return NextResponse.json({ success: true, message: "Test email sent!" })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message })
  }
}
