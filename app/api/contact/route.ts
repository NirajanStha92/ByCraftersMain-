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
        address: process.env.USER?.toString() ?? "badb44076@gmail.com",
      },
      receiver: {
        name: "Nimesh Regmi",
        address: "regminimesh7@gmail.com",
      },
      name,
      email,
      phoneNumber,
      message,
      service,
    });

    if (result.accepted) {
      return NextResponse.json({ message: "Email sent successfully" });
    } else {
      return NextResponse.json(
        { message: "Failed to send email" },
        { status: 500 }
      );
    }
  } catch (error: any) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { message: "Failed to send email", error: error.message },
      { status: 500 }
    );
  }
}