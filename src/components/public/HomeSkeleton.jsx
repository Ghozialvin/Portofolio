import React from "react";
import { Skeleton } from "@/components/common/Skeleton";
import { Container } from "./SectionHeading";

/* Placeholder shaped like the hero, stats and project cards, shown while content loads. */
const HomeSkeleton = ({ withNavbar = false }) => (
  <div aria-busy="true" aria-label="Loading portfolio" className="min-h-screen">
    {withNavbar && (
      <div className="fixed inset-x-0 top-4 z-50 px-4">
        <div className="nav-surface mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl px-4">
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10" />
            <Skeleton className="h-4 w-36" />
          </div>
          <Skeleton className="h-10 w-28 rounded-xl" />
        </div>
      </div>
    )}

    {/* Hero */}
    <section className="pt-32 sm:pt-40 pb-10">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start">
            <Skeleton className="h-12 sm:h-16 w-56 sm:w-72" />
            <Skeleton className="mt-4 h-12 sm:h-16 w-72 sm:w-[28rem] max-w-full" />
            <Skeleton className="mt-8 h-6 w-80 max-w-full" />
            <div className="mt-6 w-full max-w-xl space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-4 w-4/5" />
            </div>
            <div className="mt-10 flex gap-3">
              <Skeleton className="h-12 w-40 rounded-xl" />
              <Skeleton className="h-12 w-40 rounded-xl" />
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="rounded-[28px] border-2 border-violet-500/30 p-3">
              <Skeleton className="w-64 sm:w-80 aspect-[4/5] rounded-2xl" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="surface flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4 rounded-2xl p-4 sm:p-5">
              <Skeleton className="h-10 w-10 sm:h-12 sm:w-12 shrink-0" />
              <div className="w-full space-y-2">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-3 w-32 max-w-full" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>

    {/* Project cards */}
    <section className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-col items-center">
          <Skeleton className="h-6 w-36 rounded-full" />
          <Skeleton className="mt-4 h-10 w-80 max-w-full" />
          <Skeleton className="mt-4 h-4 w-96 max-w-full" />
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="surface rounded-2xl p-4">
              <Skeleton className="aspect-[16/10] w-full" />
              <Skeleton className="mt-5 h-5 w-3/4" />
              <Skeleton className="mt-3 h-4 w-full" />
              <Skeleton className="mt-2 h-4 w-5/6" />
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Skeleton className="h-11 rounded-xl" />
                <Skeleton className="h-11 rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  </div>
);

export default HomeSkeleton;
