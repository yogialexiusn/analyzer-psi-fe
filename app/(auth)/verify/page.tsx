"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import api from "@/app/lib/api";


export default function VerifyPage() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [message, setMessage] = useState("Verifying...");

    useEffect(() => {
        const token = searchParams.get("token");
        if (!token) {
            setMessage("Invalid link");
            return;
        }

        const verify = async () => {
            try {
                const res = await api.post("/api/auth/verify", { token });
                setMessage(res.data.message);
                localStorage.setItem("access_token", res.data.token);
                // Redirect to dashboard after 2s
                setTimeout(() => router.push("/books"), 2000);
            } catch (err: any) {
                setMessage(err.response?.data?.message || "Verification failed");
            }
        };

        verify();
    }, [searchParams, router]);

    return (
        <div className="min-h-screen flex items-center justify-center">
            <p className="text-center text-lg">{message}</p>
        </div>
    );
}
