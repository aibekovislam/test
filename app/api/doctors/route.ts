import { NextResponse } from "next/server";
import { getDoctors } from "@/lib/data";

export async function GET() {
  return NextResponse.json({ doctors: getDoctors() });
}
