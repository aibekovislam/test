import "./globals.css";
import "antd/dist/reset.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Appointments",
  description: "Calendar of appointments"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
