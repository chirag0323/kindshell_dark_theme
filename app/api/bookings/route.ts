import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const bookingSchema = z.object({
  name: z.string().trim().min(2).max(120), email: z.string().trim().email().max(254),
  interest: z.string().trim().min(2).max(120), message: z.string().trim().min(10).max(2_000),
});

export async function POST(request: Request) {
  try {
    const payload = bookingSchema.parse(await request.json());
    const booking = await prisma.booking.create({ data: { startsAt: new Date(), status: "NEW", ...payload }, select: { id: true } });
    return NextResponse.json({ bookingId: booking.id }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: "Please complete all fields with valid information." }, { status: 400 });
    console.error("Booking creation failed", error);
    return NextResponse.json({ error: "We could not save your consultation request. Please try again." }, { status: 500 });
  }
}
