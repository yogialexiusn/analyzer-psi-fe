"use client";

import { useState, useEffect } from "react";
import BookCard, { Book } from "@/components/BookCard";

export default function WishlistPage() {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(false);
    const [emailExists, setEmailExists] = useState(true);
    const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

    useEffect(() => {
        const email = localStorage.getItem("email");

        if (!email) {
            setEmailExists(false);
            return;
        }

        setEmailExists(true);
        setLoading(true);

        fetch(`${BASE_URL}/books/wishlist?email=${email}`)
            .then(res => res.json())
            .then((data) => {
                setBooks(Array.isArray(data) ? data : []);
            })
            .finally(() => setLoading(false));
    }, []);

    // Jika user belum login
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
                        Untuk memanfaatkan menu Read Later, silakan login terlebih dahulu.
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section className="px-4 py-6">
            <h1 className="text-2xl font-bold mb-6">Wishlist</h1>

            {loading && <p>Loading...</p>}

            {books.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                    {books.map((book) => (
                        <BookCard key={book.id} book={book} />
                    ))}
                </div>
            ) : !loading ? (
                <p className="mt-4 text-gray-500">
                    Wishlist kamu kosong, tambahkan buku favoritmu!
                </p>
            ) : null}
        </section>
    );
}
