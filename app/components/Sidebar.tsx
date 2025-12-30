"use client";

import { useState } from "react";
import { SidebarItem } from "./SidebarItem";
import { IUserRole, SIDEBAR_MENU } from "./Menu/menu";
import { ICON_MAP } from "./Menu/IconMap";
import { useMediaQuery } from "@/library/useMediaQuery";
import SvgChevronLeft from "../icon/chevron-left";

const currentRole: IUserRole = "ADMIN"; // nanti dari auth

export function Sidebar() {
  const isMobile = useMediaQuery("(max-width: 640px)");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <>
      {/* Overlay */}
      {isMobile && mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`
          sticky md:static z-50 h-screen bg-[#1e1f23] shadow-2xl text-white
          transition-all duration-300
          ${
            isMobile
              ? mobileOpen
                ? "left-0 w-64"
                : "-left-full w-64"
              : collapsed
              ? "w-16"
              : "w-64"
          }
        `}
      >
        <div className="h-14 flex items-center justify-between px-4 border-slate-800">
          {!collapsed && <span className="font-bold">MyApp</span>}

          {!isMobile && (
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden md:block"
            >
              <SvgChevronLeft
                height="27px"
                className={`transition-transform cursor-pointer ${
                  collapsed ? "rotate-180" : ""
                }`}
              />
            </button>
          )}

          {isMobile && <button onClick={() => setMobileOpen(false)}>✕</button>}
        </div>

        <nav className="px-2 py-1 ">
          {SIDEBAR_MENU.filter((m) => m.roles.includes(currentRole)).map(
            (menu) => {
              return (
                <SidebarItem
                  key={menu.label}
                  icon={ICON_MAP[menu.icon]}
                  label={menu.label}
                  path={menu.path}
                  collapsed={!isMobile && collapsed}
                  isMobile={isMobile as boolean}
                  closeMobile={() => setMobileOpen(false)}
                  childrenItems={menu.children}
                />
              );
            }
          )}
        </nav>
      </aside>

      {/* Burger */}
      {isMobile && (
        <button
          onClick={() => setMobileOpen(true)}
          className="fixed bottom-4 right-4 z-50 bg-slate-900 text-white p-3 rounded-full"
        >
          ☰
        </button>
      )}
    </>
  );
}
