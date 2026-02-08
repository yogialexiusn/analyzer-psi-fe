"use client";

import { useState } from "react";
import Sidebar from "@/components/SideBar";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const isLoggedIn = true; // ganti dari auth kamu

  return (
    <div className="flex">
      <Sidebar
        isLoggedIn={isLoggedIn}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />

      <main
        className={`
          flex-1 min-h-screen
          transition-all duration-300
          ${isCollapsed ? "ml-20" : "ml-64"}
        `}
      >
        {children}
      </main>
    </div>
  );
}
