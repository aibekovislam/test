import { NextResponse } from "next/server";
import { getAppointmentsForDate } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date") ?? new Date().toISOString().slice(0, 10);
  return NextResponse.json({ date, appointments: getAppointmentsForDate(date) });
}
