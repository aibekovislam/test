"use client";

import { Button, Input } from "antd";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useCalendarStore } from "@/store/calendar";
import { addDays, format, parseISO } from "date-fns";
import { ru } from "date-fns/locale";

export default function Topbar() {
  const selectedDate = useCalendarStore((s) => s.selectedDate);
  const setSelectedDate = useCalendarStore((s) => s.setSelectedDate);
  const nowLabel = useCalendarStore((s) => s.nowLabel);
  const search = useCalendarStore((s) => s.search);
  const setSearch = useCalendarStore((s) => s.setSearch);

  const dateObj = parseISO(selectedDate);
  const dateLabel = format(dateObj, "d MMMM yyyy", { locale: ru });

  return (
    <header className="sticky top-0 z-20 border-b border-slate-100 bg-white">
      <div className="flex flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <Button
            type="default"
            icon={<ChevronLeft size={16} />}
            onClick={() => setSelectedDate(format(addDays(dateObj, -1), "yyyy-MM-dd"))}
          />
          <Button
            type="default"
            icon={<ChevronRight size={16} />}
            onClick={() => setSelectedDate(format(addDays(dateObj, 1), "yyyy-MM-dd"))}
          />
          <Button type="default" onClick={() => setSelectedDate(new Date().toISOString().slice(0, 10))}>
            Сегодня
          </Button>
          <div className="ml-2">
            <div className="text-sm font-semibold text-slate-900">{dateLabel}</div>
            <div className="text-xs text-slate-500">{nowLabel}</div>
          </div>
        </div>

        <div className="flex w-full items-center gap-2 md:w-[380px]">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            prefix={<Search size={16} className="text-slate-400" />}
            placeholder="Поиск по пациенту"
            size="large"
          />
        </div>
      </div>
    </header>
  );
}
