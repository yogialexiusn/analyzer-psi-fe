"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import api from "@/app/lib/api";
import { useAuth } from "@/app/providers/AuthProvider";


export default function LoginPage() {
    const { login } = useAuth();
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        // validasi sederhana
        if (!email || !password) {
            setError("Please fill out all fields");
            return;
        }

        try {
            const res = await api.post("/api/auth/login", { email, password });
            const { access_token, refresh_token } = res.data;
            localStorage.setItem("access_token", access_token);
            localStorage.setItem("refresh_token", refresh_token);
            localStorage.setItem("email", email);
            login(email);
            router.push("/books");
        } catch (err: any) {
            setError(err.response?.data?.message || "Login failed");
        }
    }


    return (
        <div className="min-h-screen flex items-center justify-center">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-sm p-6 border rounded-xl space-y-4"
            >
                <h1 className="text-2xl font-bold">Login</h1>

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full px-4 py-2 border rounded-lg"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full px-4 py-2 border rounded-lg"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {error && <p className="text-red-500 text-sm">{error}</p>}

                <button
                    type="submit"
                    className="w-full py-2 bg-black text-white rounded-lg cursor-pointer hover:bg-gray-800 transition"
                >
                    Login
                </button>

                <p className="text-sm text-center">
                    Belum punya akun? <a href="/register" className="underline">Register</a>
                </p>
            </form>
        </div>
    );
};
