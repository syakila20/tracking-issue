"use client";

import Image from "next/image";
import { useState } from "react";
interface ILink {
  label: string;
  href: string;
}

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    // <header className="h-1/5 bg-white border-b flex items-center justify-between px-7">
    //   <h1 className="font-semibold">My Dashboard</h1>
    //
    // </header>
    <header className="sticky inset-0 z-50 backdrop-blur-lg">
      <nav className="flex gap-8 px-6 transition-all duration-200 ease-in-out lg:px-12 py-4">
        <div className="flex-10" />

        <div className="relative flex items-center justify-center "></div>
        <div className="relative flex flex-row">
          <div
            className="relative flex flex-row items-center"
            onClick={() => setOpen(!open)}
          >
            <span className="hidden sm:block text-sm mr-5">
              Syaputra Santoso
            </span>
            <div className="border-b border-amber-300 flex-1 relative w-8.5 h-8.5 rounded-full">
              <Image
                src={`https://robohash.org/Pu`}
                alt="robot"
                fill
                className="w-8 h-8 rounded-full"
              />
            </div>
          </div>

          {open && (
            <div className="absolute right-0 mt-10 w-45 rounded shadow text-right">
              <button className="w-full cursor-pointer px-4 py-2 hover:bg-slate-900 hover:text-amber-200">
                Profile
              </button>
              <button className="w-full cursor-pointer px-4 py-2 hover:bg-slate-900 hover:text-amber-200">
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
