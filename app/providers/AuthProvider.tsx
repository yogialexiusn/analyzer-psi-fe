"use client"; // Next.js client component

import { createContext, useContext, useEffect, useState } from "react";

type User = { email: string };
type AuthContextType = {
    user: User | null;
    login: (email: string) => void;
    logout: () => void;
    isLoggedIn: boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
    return ctx;
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true); //

    useEffect(() => {
        const saved = localStorage.getItem("user");
        if (saved) setUser(JSON.parse(saved));
        setLoading(false); // 🔹 selesai cek localStorage
    }, []);

    const login = (email: string) => {
        const user = { email };
        setUser(user);
        localStorage.setItem("user", JSON.stringify(user));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    };

    const isLoggedIn = user !== null;

    // 🔹 jangan render children sebelum loading selesai
    if (loading) return null;

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoggedIn }}>
            {children}
        </AuthContext.Provider>
    );
}
