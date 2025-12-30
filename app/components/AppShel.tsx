import React from "react";
import Navbar from "../Navbar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col transition-all duration-300">
      <Navbar />
      {children}
    </div>
  );
}
