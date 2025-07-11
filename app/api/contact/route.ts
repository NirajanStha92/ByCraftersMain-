import { NextRequest, NextResponse } from "next/server";
import { sendEmail } from "@/components/lib/api";
// D:\Projects\Django and Next.js project\BIpinCreateAgency\bipincreates\src\components\lib

export async function POST(req: NextRequest) {
  const { name, email, message, service ,phoneNumber} = await req.json();
  console.log(name, email, message, service, phoneNumber);

  try {
    const result = await sendEmail({
      sender: {
        name: "Customer",
        address: process.env.USER?.toString() || "badb44076@gmail.com", // Use authenticated user as sender
      },
      receiver: {
        name: "ByCrafters.com",
        address: "bycraftersllc@gmail.com",
      },
      name,
      email,
      phoneNumber,
      message,
      service,
    });
    console.log("Email send result:", result);
    if (result.accepted) {
      return NextResponse.json({ message: "Email sent successfully" });
    } else {
      return NextResponse.json(
        { message: "Failed to send email" },
        { status: 500 }
      );
    }
  } catch (error: any) {
    console.error("Error sending email:", error); // Log full error for debugging
    return NextResponse.json(
      { message: "Failed to send email", error: error?.message || error },
      { status: 500 }
    );
  }
}