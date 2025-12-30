"use client";

import React from "react";

export default function ClientProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="w-full px-6  mt-4 lg:px-10 xl:px-16 overflow-scroll">
      {children}
    </main>
  );
}
