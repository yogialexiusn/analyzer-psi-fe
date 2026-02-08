"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Book,
  List,
  Bookmark,
  PanelLeftOpen,
  PanelLeftClose,
  ArchiveIcon
} from "lucide-react";

type SidebarProps = {
  isLoggedIn: boolean;
  isCollapsed: boolean;
  setIsCollapsed: (v: boolean) => void;
};

export default function Sidebar({
  isLoggedIn,
  isCollapsed,
  setIsCollapsed,
}: SidebarProps) {
  const pathname = usePathname();

  if (!isLoggedIn) return null;

  const menu = [
    { name: "Books", href: "/books", icon: Book },
    { name: "Read Later", href: "/wishlist", icon: Bookmark },
    { name: "Reading History", href: "/history", icon: List },
    { name: "Admin", href: "/admin", icon: ArchiveIcon }
  ];

  return (
    <aside
      className={`
        fixed top-16 left-0 h-[calc(100vh-4rem)] w-64"
        h-screen
        bg-white dark:bg-gray-900
        flex flex-col
        overflow-hidden
        transition-all duration-300
        ${isCollapsed ? "w-20" : "w-64"}
      `}
    >
      {/* Header */}
      <div className="relative h-16 flex items-center px-4">
        {!isCollapsed && (
          <span className="text-xs uppercase tracking-wider text-gray-500">
            Menu
          </span>
        )}

        {/* TOGGLE BUTTON — SELALU ADA */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="
            absolute right-3 top-1/2 -translate-y-1/2
            p-2 rounded-md
            text-gray-700 dark:text-gray-300
            hover:bg-gray-100 dark:hover:bg-gray-800
            transition cursor-pointer
          "
          aria-label="Toggle sidebar"
        >
          {isCollapsed ? (
            <PanelLeftOpen size={18} />
          ) : (
            <PanelLeftClose size={18} />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-3 space-y-1">
        {menu.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`
                flex items-center gap-3
                px-3 py-2 rounded-lg relative
                transition cursor-pointer
                ${active
                  ? "bg-gray-200 dark:bg-gray-800 font-semibold before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:bg-blue-500"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
                }
              `}
            >
              <Icon size={18} />
              {!isCollapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
