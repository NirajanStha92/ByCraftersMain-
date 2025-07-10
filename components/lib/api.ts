
import nodemailer from "nodemailer";
import type Mail from "nodemailer/lib/mailer";
import SMTPTransport from "nodemailer/lib/smtp-transport";

const transporter = nodemailer.createTransport({
  host: process.env.HOST_NAME,
  port: parseInt(process.env.HOST_PORT || "0"), // Ensure port is parsed as integer
  // secure: process.env.NODE_ENV !== "development",
  secure: false,
  auth: {
    user: process.env.USER,
    pass: process.env.PASS,
  },
} as SMTPTransport.Options);
// name: "",
//           email: "",
//           message: "",
//           service: "",
//           phoneNumber: ""
type SendEmailData = {
  sender: Mail.Address;
  receiver: Mail.Address;
  name: string;
  email: string;
  phoneNumber: string;
  message: string;
  service: string;
};

export const sendEmail = async (data: SendEmailData) => {
  try {
    const { sender, receiver, name, email, phoneNumber, message,service } = data;
    await transporter.sendMail({
      from: sender,
      to: receiver,
      subject: "Mail from portfolio website",
      text: `Name: ${name}\nEmail: ${email}\nservice:${service}\nPhone: ${phoneNumber}\n\n message:${message}`,
      html: `<div style="font-family: Arial, sans-serif; color: #333333; line-height: 1.5;"> <h1 style="color: #0066cc;">Contact Form Submission</h1><h3><strong style="font-weight:bold">Subject:</strong> Mail from portfolio website</h3> <h4><strong style="font-weight:bold">Name:</strong> ${name}</h4> <h4><strong style="font-weight:bold">Email:</strong> <a href="mailto:${email}">${email}</a></h4> <h4><strong style="font-weight:bold">service:</strong> ${service}</h4> <h4><strong style="font-weight:bold">Phone:</strong> <a href="tel:${phoneNumber}">${phoneNumber}</a></h4> <h3>${message}</h3></div>`,
    });
    return { accepted: true };
  } catch (error) {
    throw new Error("Failed to send email. Plz contact through social media which are in footer.");
  }
};