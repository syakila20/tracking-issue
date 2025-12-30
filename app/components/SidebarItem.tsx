"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SvgChevronDown from "../icon/chevron-down";
import { isActivePath } from "@/library/getLastPathname";

interface Props {
  icon: React.ReactNode;
  label: string;
  path?: string;
  collapsed: boolean;
  childrenItems?: {
    label: string;
    path: string;
  }[];
}

export function SidebarItem({
  icon,
  label,
  path,
  collapsed,
  childrenItems,
}: Props) {
  const pathname = usePathname();

  const isActive = isActivePath(pathname, path);
  const isChildActive =
    childrenItems?.some((c) => isActivePath(pathname, c.path)) ?? false;

  const [open, setOpen] = useState(isChildActive);

  useEffect(() => {
    if (!collapsed && isChildActive) setOpen(true);
    if (collapsed) setOpen(false);
  }, [collapsed, isChildActive]);

  const baseClass = `
    w-full flex items-center gap-3 px-3 py-2 rounded
    transition-colors
    ${
      isActive || isChildActive
        ? "bg-slate-800 text-white"
        : collapsed
        ? ""
        : "hover:bg-slate-800"
    }
  `;

  return (
    <div className="relative group mt-3">
      {childrenItems ? (
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className={baseClass}
        >
          {/* ================= ICON + TOOLTIP + FLYOUT ================= */}
          <div className="relative group/icon flex items-center justify-center">
            {icon}

            {collapsed && (
              <>
                {/* HOVER BRIDGE */}
                <div
                  className="
          absolute left-full top-0
          w-6 h-full
          pointer-events-auto
        "
                />

                {/* SUBMENU FLYOUT */}
                <div
                  className="
          absolute left-full mt-15 ml-6 z-40
          min-w-[190px]
          rounded-xl
          bg-gradient-to-b from-slate-900 to-slate-800
          border border-slate-700/70
          shadow-xl
          opacity-0 group-hover/icon:opacity-100
          translate-x-2 group-hover/icon:translate-x-0
          transition-all duration-200 delay-150
          pointer-events-none group-hover/icon:pointer-events-auto
        "
                >
                  <div className="px-4 py-2 text-sm font-semibold border-b border-slate-700/70">
                    {label}
                  </div>

                  <div className="py-1">
                    {childrenItems.map((item) => {
                      const active = isActivePath(pathname, item.path);

                      return (
                        <Link
                          key={item.label}
                          href={item.path}
                          className={`
                  block px-4 py-2 text-sm transition-colors
                  ${
                    active
                      ? "bg-slate-700/60 text-white"
                      : "hover:bg-slate-700/40"
                  }
                `}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>

          {!collapsed && (
            <>
              <span className="flex-1 text-left">{label}</span>
              <SvgChevronDown
                className={`transition-transform ${open ? "rotate-180" : ""}`}
              />
            </>
          )}
        </button>
      ) : (
        <Link href={path ?? "#"} className={baseClass}>
          {/* ================= ICON + TOOLTIP ================= */}
          <div className="relative group/icon flex items-center justify-center">
            {icon}

            {collapsed && (
              <>
                <div className="absolute left-full top-0 w-3 h-full" />
                <div
                  className="
                    absolute left-full top-1/2 -translate-y-1/2 ml-2 z-50
                    px-3 py-1 text-xs
                    bg-black text-white rounded
                    whitespace-nowrap
                    opacity-0 group-hover/icon:opacity-100
                    transition-opacity duration-300 delay-150
                    pointer-events-none
                  "
                >
                  {label}
                </div>
              </>
            )}
          </div>

          {!collapsed && <span className="flex-1 text-left">{label}</span>}
        </Link>
      )}

      {/* ================= SUB MENU (EXPANDED MODE) ================= */}
      {!collapsed && childrenItems && (
        <div
          className={`
            overflow-hidden transition-all duration-300 ease-out
            ${open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}
          `}
        >
          <div className="ml-8 mt-1 space-y-1">
            {childrenItems.map((item) => {
              const active = isActivePath(pathname, item.path);

              return (
                <Link
                  key={item.label}
                  href={item.path}
                  className={`
                    block px-2 py-1 text-sm rounded
                    transition-colors
                    ${active ? "bg-slate-800 text-white" : "hover:bg-slate-800"}
                  `}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
