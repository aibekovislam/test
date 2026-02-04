"use client";

import { useMemo } from "react";
import { toMinutes } from "@/lib/time";

export default function TimeColumn({
  dayStart,
  dayEnd,
  stepMinutes
}: {
  dayStart: string;
  dayEnd: string;
  stepMinutes: number;
}) {
  const slots = useMemo(() => {
    const start = toMinutes(dayStart);
    const end = toMinutes(dayEnd);
    const out: string[] = [];
    for (let m = start; m <= end; m += stepMinutes) {
      const h = String(Math.floor(m / 60)).padStart(2, "0");
      const mm = String(m % 60).padStart(2, "0");
      out.push(`${h}:${mm}`);
    }
    return out;
  }, [dayStart, dayEnd, stepMinutes]);

  return (
    <div className="relative">
      <div className="sticky top-0 z-10 border-b border-slate-100 bg-white px-3 py-4 text-xs font-medium text-slate-500">
        Время
      </div>
      <div className="relative">
        {slots.map((t) => (
          <div key={t} className="h-12 border-b border-slate-100 px-3 py-2 text-[11px] text-slate-500">
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}
