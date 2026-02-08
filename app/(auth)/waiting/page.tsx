"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function WaitingPage() {
    const router = useRouter();

    const handleBackHome = () => {
        localStorage.removeItem("emailVerifiedPending"); // bersihkan flag
        router.push("/");
    };

    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 px-4 text-center">
            <h1 className="text-3xl font-bold mb-4 text-gray-800">📬 Verifikasi Email Diperlukan</h1>
            <p className="text-gray-600 mb-6 max-w-md">
                Terima kasih telah mendaftar! <br />
                Silakan cek inbox email Anda dan klik tautan verifikasi untuk melanjutkan membaca lebih banyak buku favorit Anda.
            </p>
            <button
                onClick={handleBackHome}
                className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
                Kembali ke Beranda
            </button>
        </div>
    );
}
