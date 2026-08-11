import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, phone, message } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    const volunteer = await prisma.volunteer.create({
      data: {
        name,
        email,
        phone,
        message,
      },
    });

    return NextResponse.json(volunteer, { status: 201 });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Unable to create volunteer application." },
      { status: 500 }
    );
  }
}