import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

function authorized(request: Request) {
  const key = process.env.ADMIN_DASHBOARD_KEY;
  return Boolean(key) && request.headers.get("x-admin-key") === key;
}

export async function GET(request: Request) {
  if (!authorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const bookings = await prisma.booking.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(bookings);
}

const updateSchema = z.object({ id: z.string().cuid(), status: z.enum(["NEW", "CONTACTED", "CONFIRMED", "CLOSED"]) });

export async function PATCH(request: Request) {
  if (!authorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { id, status } = updateSchema.parse(await request.json());
    const booking = await prisma.booking.update({ where: { id }, data: { status } });
    return NextResponse.json(booking);
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: "Invalid booking update" }, { status: 400 });
    return NextResponse.json({ error: "Booking not found" }, { status: 404 });
  }
}

const deleteSchema = z.object({ ids: z.array(z.string().cuid()).min(1).max(100) });

export async function DELETE(request: Request) {
  if (!authorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { ids } = deleteSchema.parse(await request.json());
    const result = await prisma.booking.deleteMany({ where: { id: { in: ids } } });
    return NextResponse.json({ deleted: result.count });
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: "Invalid booking selection" }, { status: 400 });
    return NextResponse.json({ error: "Could not delete bookings" }, { status: 500 });
  }
}
