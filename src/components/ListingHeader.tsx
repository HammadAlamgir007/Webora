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
    <header className="mb-4">
      {icon ? (
        <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
          {icon}
          <h1 className="text-display-hero text-[#141416]">{title}</h1>
        </div>
      ) : (
        <h1 className="text-display-hero text-[#141416] mb-1.5">{title}</h1>
      )}
      <p className="text-[14.5px] text-[#42424a] max-w-2xl">{summary}</p>
      {children}
    </header>
  );
}

export function ListingSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-5 animate-pulse">
      <div className="h-9 w-72 max-w-full rounded-2xl bg-black/[0.07] mb-4" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-3">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <div key={i} className="h-36 rounded-2xl bg-white border border-black/[0.06]" />
        ))}
      </div>
    </div>
  );
}
