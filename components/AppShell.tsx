"use client";

import { useEffect } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import CalendarGrid from "./calendar/CalendarGrid";
import { useCalendarStore } from "@/store/calendar";
import { format } from "date-fns";
import { ru } from "date-fns/locale";

async function fetchJSON<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Network error");
  return res.json() as Promise<T>;
}

export default function AppShell() {
  const selectedDate = useCalendarStore((s) => s.selectedDate);
  const setData = useCalendarStore((s) => s.setData);
  const setLoading = useCalendarStore((s) => s.setLoading);
  const setNowLabel = useCalendarStore((s) => s.setNowLabel);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        setLoading(true);
        const [{ doctors }, { appointments }] = await Promise.all([
          fetchJSON<{ doctors: any[] }>("/api/doctors"),
          fetchJSON<{ appointments: any[] }>(`/api/appointments?date=${selectedDate}`)
        ]);
        if (active) setData(doctors, appointments);
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    return () => {
      active = false;
    };
  }, [selectedDate, setData, setLoading]);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const label = format(now, "EEE, d MMMM HH:mm", { locale: ru });
      setNowLabel(label);
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [setNowLabel]);

  return (
    <div className="min-h-screen w-full">
      <div className="mx-auto flex min-h-screen w-full max-w-[1600px] bg-white shadow-sm">
        <Sidebar />
        <main className="flex min-w-0 flex-1 flex-col">
          <Topbar />
          <CalendarGrid />
        </main>
      </div>
    </div>
  );
}
