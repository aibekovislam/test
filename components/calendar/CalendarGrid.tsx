"use client";

import { useMemo } from "react";
import { useCalendarStore } from "@/store/calendar";
import type { Doctor } from "@/lib/types";
import TimeColumn from "./TimeColumn";
import DoctorColumn from "./DoctorColumn";

const dayStart = "08:00";
const dayEnd = "20:00";
const stepMinutes = 30;

export default function CalendarGrid() {
  const doctors = useCalendarStore((s) => s.doctors);
  const appointments = useCalendarStore((s) => s.appointments);
  const search = useCalendarStore((s) => s.search.trim().toLowerCase());

  const filteredAppointments = useMemo(() => {
    if (!search) return appointments;
    return appointments.filter((a) => a.patient.toLowerCase().includes(search));
  }, [appointments, search]);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <div className="w-[84px] shrink-0 border-r border-slate-100 bg-white">
          <TimeColumn dayStart={dayStart} dayEnd={dayEnd} stepMinutes={stepMinutes} />
        </div>

        <div className="min-w-0 flex-1 overflow-auto">
          <div className="min-w-[820px]">
            <div
              className="sticky top-0 z-10 grid grid-cols-[repeat(var(--cols),minmax(240px,1fr))] border-b border-slate-100 bg-white"
              style={{ ["--cols" as any]: Math.max(1, doctors.length) }}
            >
              {doctors.map((d) => (
                <DoctorHeader key={d.id} doctor={d} />
              ))}
            </div>

            <div
              className="grid grid-cols-[repeat(var(--cols),minmax(240px,1fr))]"
              style={{ ["--cols" as any]: Math.max(1, doctors.length) }}
            >
              {doctors.map((d) => (
                <DoctorColumn
                  key={d.id}
                  doctor={d}
                  dayStart={dayStart}
                  dayEnd={dayEnd}
                  stepMinutes={stepMinutes}
                  appointments={filteredAppointments.filter((a) => a.doctor === d.doctor)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100 bg-white p-3 text-xs text-slate-500 md:hidden">
        Свайпайте по горизонтали для просмотра специалистов
      </div>
    </div>
  );
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  const a = parts[0]?.[0] ?? "";
  const b = parts[1]?.[0] ?? "";
  return (a + b).toUpperCase();
}

function DoctorHeader({ doctor }: { doctor: Doctor }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white md:flex">
        {initials(doctor.doctor)}
      </div>
      <div className="min-w-0">
        <div className="truncate text-sm font-semibold text-slate-900">{doctor.doctor}</div>
        <div className="truncate text-xs text-slate-500">{doctor.specialty}</div>
      </div>
    </div>
  );
}
