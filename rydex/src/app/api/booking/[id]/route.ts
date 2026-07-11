import connectDb from "@/lib/db";
import Booking from "@/models/booking.model";
import { NextResponse } from "next/server";
import { auth } from "@/auth";

import User from "@/models/user.model";
import Vehicle from "@/models/vehicle.model";

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDb();
    
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const currentUserId = session.user.id;
    const currentUserRole = session.user.role;
    const id = (await context.params).id;

    const booking = await Booking.findById(id).populate("driver vehicle");
    if (!booking) {
      return NextResponse.json({ message: "Booking not found" }, { status: 404 });
    }

    const isRider = booking.user?.toString() === currentUserId;
    const isDriver = booking.driver?._id?.toString() === currentUserId;
    const isAdmin = currentUserRole === "admin";

    if (!isRider && !isDriver && !isAdmin) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const bookingData = booking.toObject();

    if (isDriver) {
      delete bookingData.pickupOtp;
      delete bookingData.dropOtp;
    }

    return NextResponse.json(bookingData);
  } catch (error) {
    console.error("Booking fetch error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}