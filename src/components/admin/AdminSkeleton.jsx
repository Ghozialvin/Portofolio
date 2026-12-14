import React from "react";
import { Skeleton } from "@/components/common/Skeleton";

/* Content area placeholder: stat cards + list rows. */
export const AdminContentSkeleton = ({ rows = 4 }) => (
  <div aria-busy="true" aria-label="Memuat data" className="space-y-4">
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
        <Skeleton tone="dark" className="h-14 w-20 shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton tone="dark" className="h-4 w-1/2" />
          <Skeleton tone="dark" className="h-3 w-3/4" />
        </div>
        <Skeleton tone="dark" className="h-8 w-16 rounded-lg" />
      </div>
    ))}
  </div>
);

/* Full admin shell placeholder: sidebar + header + content. Used while the session is checked. */
const AdminSkeleton = () => (
  <div aria-busy="true" aria-label="Memeriksa sesi" className="flex min-h-screen bg-slate-950">
    <aside className="hidden w-64 shrink-0 flex-col gap-3 border-r border-slate-800 p-5 md:flex">
      <div className="mb-6 flex items-center gap-3">
        <Skeleton tone="dark" className="h-10 w-10" />
        <Skeleton tone="dark" className="h-4 w-28" />
      </div>
      {Array.from({ length: 6 }).map((_, i) => (
        <Skeleton key={i} tone="dark" className="h-10 w-full" />
      ))}
    </aside>

    <main className="flex-1 space-y-6 p-6">
      <Skeleton tone="dark" className="h-8 w-56" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} tone="dark" className="h-24 rounded-2xl" />
        ))}
      </div>
      <AdminContentSkeleton />
    </main>
  </div>
);

export default AdminSkeleton;
