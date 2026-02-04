"use client";

import type { Appointment, Doctor } from "@/lib/types";
import { toMinutes, clamp } from "@/lib/time";
import AppointmentCard from "./AppointmentCard";

export default function DoctorColumn({
  doctor,
  appointments,
  dayStart,
  dayEnd,
  stepMinutes
}: {
  doctor: Doctor;
  appointments: Appointment[];
  dayStart: string;
  dayEnd: string;
  stepMinutes: number;
}) {
  const start = toMinutes(dayStart);
  const end = toMinutes(dayEnd);
  const slotHeight = 48;
  const totalSlots = Math.floor((end - start) / stepMinutes) + 1;
  const height = totalSlots * slotHeight;

  return (
    <div className="relative border-r border-slate-100">
      <div className="relative" style={{ height }}>
        <GridLines totalSlots={totalSlots} slotHeight={slotHeight} />
        {appointments.map((a) => {
          const s = toMinutes(a.timeStart);
          const e = toMinutes(a.timeEnd);
          const top = ((clamp(s, start, end) - start) / stepMinutes) * slotHeight;
          const h = (Math.max(stepMinutes, clamp(e, start, end) - clamp(s, start, end)) / stepMinutes) * slotHeight;
          return (
            <div key={a.id} className="absolute left-2 right-2" style={{ top, height: h }}>
              <AppointmentCard appointment={a} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function GridLines({ totalSlots, slotHeight }: { totalSlots: number; slotHeight: number }) {
  return (
    <div className="absolute inset-0">
      {Array.from({ length: totalSlots }).map((_, i) => (
        <div key={i} className="border-b border-slate-100" style={{ height: slotHeight }} />
      ))}
    </div>
  );
}
