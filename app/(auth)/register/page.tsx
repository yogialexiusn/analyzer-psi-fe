"use client";

import api from "@/app/lib/api";
import { useRouter } from "next/navigation";
import { useState } from "react";
export default function RegisterPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setMessage("");

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError("Please enter a valid email");
            return;
        }

        try {
            const res = await api.post("/api/auth/register", { email });
            setMessage(res.data.message);
            setEmail("");
            // redirect to login after 2s
            setTimeout(() => router.push("/waiting"), 2500);
        } catch (err: any) {
            setError(err.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-sm p-6 border rounded-xl space-y-4"
            >
                <h1 className="text-2xl font-bold">Register</h1>

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full px-4 py-2 border rounded-lg"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                {error && <p className="text-red-500 text-sm">{error}</p>}
                {message && <p className="text-green-500 text-sm">{message}</p>}

                <button
                    type="submit"
                    className="w-full py-2 bg-black text-white rounded-lg"
                >
                    Register
                </button>
            </form>
        </div>
    );
}
