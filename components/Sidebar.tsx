"use client";

import { LayoutDashboard, CalendarDays, Bolt } from "lucide-react";
import clsx from "clsx";

const items = [
  { key: "dashboard", icon: LayoutDashboard, active: false },
  { key: "calendar", icon: CalendarDays, active: true }
];

export default function Sidebar() {
  return (
    <aside className="hidden w-[84px] shrink-0 border-r border-slate-100 bg-white md:block">
      <div className="flex h-[64px] items-center justify-center border-b border-slate-100">
        <div className="h-9 w-9 rounded-xl bg-slate-900 flex items-center justify-center">
          <Bolt size={24} color="white" />
        </div>
      </div>
      <nav className="flex flex-col gap-2 p-3">
        {items.map((it) => {
          const Icon = it.icon;
          return (
            <button
              key={it.key}
              className={clsx(
                "group flex h-12 w-full flex-col items-center justify-center rounded-xl text-xs",
                it.active
                  ? "bg-slate-900 text-white"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              )}
              type="button"
            >
              <Icon size={18} />
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
