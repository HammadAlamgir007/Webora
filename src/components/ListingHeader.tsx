import React from "react";

/** Page header shared by the activity and country pages. */
export function ListingHeader({
  title,
  summary,
  icon,
  children,
}: {
  title: string;
  summary: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="mb-8">
      {icon ? (
        <div className="flex flex-wrap items-center gap-3.5 mb-3">
          {icon}
          <h1 className="text-display-hero text-[#141416]">{title}</h1>
        </div>
      ) : (
        <h1 className="text-display-hero text-[#141416] mb-3">{title}</h1>
      )}
      <p className="text-body-lg text-[#42424a] max-w-2xl">{summary}</p>
      {children}
    </header>
  );
}

export function ListingSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-10 animate-pulse">
      <div className="h-10 w-72 max-w-full rounded-2xl bg-black/[0.07] mb-8" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-52 rounded-[22px] bg-white border border-black/[0.06]" />
        ))}
      </div>
    </div>
  );
}
