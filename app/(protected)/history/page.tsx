"use client";

import { useState, useEffect } from "react";
import BookCard, { Book } from "@/components/BookCard";
import { Trash2 } from "lucide-react";

export default function BookmarksPage() {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(false);
    const [emailExists, setEmailExists] = useState(true);
    const [deleteAllModal, setDeleteAllModal] = useState(false);
    const [deleteConfirmText, setDeleteConfirmText] = useState("");
    const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
    const email = typeof window !== "undefined" ? localStorage.getItem("email") : null;

    useEffect(() => {
        if (!email) {
            setEmailExists(false);
            return;
        }

        setEmailExists(true);
        setLoading(true);

        fetch(`${BASE_URL}/books/history?email=${email}`)
            .then((res) => res.json())
            .then((data) => {
                setBooks(Array.isArray(data) ? data : []);
            })
            .finally(() => setLoading(false));
    }, []);

    const handleDeleteItem = async (slug: string) => {
        if (!confirm("Hapus buku " +slug+ " dari history?")) return;

        await fetch(`${BASE_URL}/book/history/delete`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ user: email, slug }),
        });

        setBooks((prev) => prev.filter((b) => b.slug !== slug));
    };

    const handleDeleteAll = async () => {
        if (deleteConfirmText.toLowerCase() !== "hapus") {
            alert('Ketik kata "hapus" untuk konfirmasi!');
            return;
        }

        await fetch(`${BASE_URL}/book/history/deleteAll`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ user: email }),
        });

        setBooks([]);
        setDeleteAllModal(false);
        setDeleteConfirmText("");
    };

     if (!emailExists) {
        return (
            <section className="flex items-center justify-center min-h-[60vh]">
                <div className="text-center p-6 bg-white shadow-md rounded-lg max-w-sm">
                    <div className="mb-4">
                        <svg
                            className="mx-auto h-12 w-12 text-blue-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5.121 17.804A13.937 13.937 0 0112 15c3.038 0 5.824 1.06 7.879 2.804M15 10a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                        </svg>
                    </div>
                    <h2 className="text-lg font-semibold mb-2">
                        Anda harus login
                    </h2>
                    <p className="text-gray-500 mb-4">
                        Untuk memanfaatkan menu Reading History, silakan login terlebih dahulu.
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section className="px-4 py-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">History</h1>
                {books.length > 0 && (
                    <button
                        onClick={() => setDeleteAllModal(true)}
                        className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
                    >
                        Hapus Semua
                    </button>
                )}
            </div>

            {loading && <p>Loading...</p>}

            {books.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 relative">
                    {books.map((book) => (
                        <div key={book.id} className="relative">
                            {/* Tombol hapus per item */}
                            <button
                                onClick={() => handleDeleteItem(book.slug)}
                                className="absolute top-2 right-2 p-1 bg-white/80 rounded-full hover:bg-red-100 transition-colors z-10"
                                title="Hapus dari history"
                            >
                                 <Trash2 className="w-6 h-6 text-red-500 hover:scale-110 transition-transform" />
                            </button>
                            <BookCard key={book.id} book={book} showBookmark={false} />
                        </div>
                    ))}
                </div>
            ) : !loading ? (
                <p className="mt-4 text-gray-500">
                    History kamu kosong, baca beberapa buku dulu ya!
                </p>
            ) : null}

            {/* Modal konfirmasi hapus semua */}
            {deleteAllModal && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg max-w-sm w-full">
                        <h2 className="text-lg font-semibold mb-4">Konfirmasi Hapus Semua</h2>
                        <p className="text-gray-500 mb-4">
                            Ketik kata <strong>hapus</strong> untuk menghapus semua history.
                        </p>
                        <input
                            type="text"
                            className="w-full mb-4 p-2 border rounded-md dark:bg-gray-700 dark:text-white"
                            value={deleteConfirmText}
                            onChange={(e) => setDeleteConfirmText(e.target.value)}
                            placeholder="Ketik 'hapus' di sini"
                        />
                        <div className="flex justify-end space-x-2">
                            <button
                                onClick={() => setDeleteAllModal(false)}
                                className="px-4 py-2 bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white rounded-md hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors"
                            >
                                Batal
                            </button>
                            <button
                                onClick={handleDeleteAll}
                                className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
                            >
                                Hapus Semua
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );

    
}
