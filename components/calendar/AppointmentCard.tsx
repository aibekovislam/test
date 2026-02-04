"use client";

import { Popover, Tag } from "antd";
import type { Appointment } from "@/lib/types";
import { formatRange } from "@/lib/time";
import clsx from "clsx";

const statusStyle: Record<Appointment["status"], { bg: string; ring: string; tag: string }> = {
  Пришел: { bg: "bg-emerald-50", ring: "ring-emerald-200", tag: "success" },
  Ожидает: { bg: "bg-amber-50", ring: "ring-amber-200", tag: "warning" },
  Отменен: { bg: "bg-rose-50", ring: "ring-rose-200", tag: "error" },
  Запланирован: { bg: "bg-sky-50", ring: "ring-sky-200", tag: "processing" }
};

export default function AppointmentCard({ appointment }: { appointment: Appointment }) {
  const st = statusStyle[appointment.status];

  const content = (
    <div className="w-[280px]">
      <div className="text-sm font-semibold text-slate-900">{appointment.patient}</div>
      <div className="mt-2 space-y-1 text-xs text-slate-600">
        <div className="flex justify-between gap-3">
          <span className="text-slate-500">Телефон</span>
          <span className="font-medium text-slate-900">{appointment.phone}</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-slate-500">Врач</span>
          <span className="font-medium text-slate-900">{appointment.doctor}</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-slate-500">Статус</span>
          <span className="font-medium text-slate-900">{appointment.status}</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-slate-500">Тип</span>
          <span className="font-medium text-slate-900">{appointment.type}</span>
        </div>
        {appointment.comment ? (
          <div className="pt-2">
            <div className="text-slate-500">Комментарий</div>
            <div className="mt-1 text-slate-900">{appointment.comment}</div>
          </div>
        ) : null}
      </div>
    </div>
  );

  return (
    <Popover content={content} placement="rightTop" trigger="hover">
      <div
        className={clsx(
          "h-full cursor-default rounded-xl p-3 shadow-sm ring-1",
          st.bg,
          st.ring,
          "transition hover:shadow-md"
        )}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-900">{formatRange(appointment.timeStart, appointment.timeEnd)}</div>
            <div className="mt-1 truncate text-sm font-semibold text-slate-900">{appointment.patient}</div>
          </div>
          <Tag color={st.tag}>{appointment.status}</Tag>
        </div>
        <div className="mt-2 text-xs text-slate-600">{appointment.type}</div>
      </div>
    </Popover>
  );
}
