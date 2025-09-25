// src/app/dashboard/layout.tsx
import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Dashboard - Next.js Assignment",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-[24px] min-h-screen">
      <aside className="w-64 border-r border-gray-200 p-4 min-h-screen">
        <h3 className="text-lg font-semibold mb-4">Dashboard</h3>
        <nav className="flex flex-col gap-2">
          <Link href="/dashboard/profile" className="text-gray-700 hover:text-blue-600">Profile</Link>
          <Link href="/dashboard/settings" className="text-gray-700 hover:text-blue-600">Settings</Link>
          <Link href="/dashboard" className="text-gray-700 hover:text-blue-600">Overview</Link>
        </nav>
      </aside>

      <section className="flex-1 p-4">{children}</section>
    </div>
  );
}
