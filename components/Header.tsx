// components/Header.tsx
"use client";


import { useAuth } from "@/app/providers/AuthProvider";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Library } from "lucide-react";

export default function Header() {
    const [darkMode, setDarkMode] = useState(false);
    const { user, isLoggedIn, logout } = useAuth();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        localStorage.removeItem("email");

        router.push("/"); // redirect to home after logout
    };

    const handleLogin = () => {
        router.push("/login");
    };

    // dark mode
    useEffect(() => {
        const storedTheme = localStorage.getItem("theme");
        const initialTheme = storedTheme === "dark" ? "dark" : "light";

        if (initialTheme === "dark") {
            document.documentElement.classList.add("dark");
            setDarkMode(true);
        } else {
            document.documentElement.classList.remove("dark");
            setDarkMode(false);
        }
    }, []);

    const toggleDarkMode = () => {
        const html = document.documentElement;
        if (html.classList.contains("dark")) {
            html.classList.remove("dark");
            localStorage.setItem("theme", "light");
            setDarkMode(false);
        } else {
            html.classList.add("dark");
            localStorage.setItem("theme", "dark");
            setDarkMode(true);
        }
    };

    return (
        <header
            className="fixed top-0 left-0 w-full z-50 bg-transparent transition-all duration-300"
        >
            <div className="mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link
                    href="/"
                    className="flex items-center gap-2 text-gray-800 dark:text-gray-100"
                >
                    <Library size={20} className="text-indigo-600" />
                    {/* <span className="text-lg    font-bold">
                        Buku Gue
                    </span> */}
                </Link>

                {/* Navigation */}
                <div className="flex gap-4">
                    {isLoggedIn ? (
                        <button
                            onClick={handleLogout}
                            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                        >
                            Logout
                        </button>
                    ) : (
                        <button
                            onClick={handleLogin}
                            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                        >
                            Login
                        </button>
                    )}
                </div>
            </div>
        </header>
    );
}
