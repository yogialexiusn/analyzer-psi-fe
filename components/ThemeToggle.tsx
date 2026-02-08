"use client";

import { useTheme } from "@/app/providers/ThemeProvider";

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="rounded-lg p-2 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            aria-label="Toggle Dark Mode"
        >
            {theme === "dark" ? "🌙" : "☀️"}
        </button>
    );
}
