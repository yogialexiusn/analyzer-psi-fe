"use client";

import Link from "next/link";
import { Heart, Bookmark } from "lucide-react";

export type Book = {
    id: number;
    slug: string;
    title: string;
    author: string;
    coverUrl: string;
    totalReads?: number;
    totalBookmarks?: number;
    totalFavorites?: number;
    pdfUrl?: string;
    bookmarked?: boolean; // true/false dari backend
};

type Props = {
    book: Book;
    showBookmark?: boolean; // secara default true khusus menu Books dan menu Read Later
};

export default function BookCard({ book, showBookmark = true }: Props) {
    const handleSave = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        const token = localStorage.getItem("access_token");
        if (!token) {
            alert("Silakan login dulu");
            return;
        }

        const email = localStorage.getItem("email");
        if (!email) {
            alert("Silakan login dulu");
            return;
        }

        try {
            const res = await fetch(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/books/bookmarked`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        title: book.title,
                        email: email,
                    }),
                }
            );

            if (!res.ok) {
                throw new Error("Failed to bookmark");
            }

            console.log("Bookmark API hit:", book.id);
        } catch (err) {
            console.error(err);
            alert("Gagal menyimpan bookmark");
        }
    };

    const handleLike = async (e: React.MouseEvent, slug: string) => {
        e.preventDefault();
        e.stopPropagation();

        const email = localStorage.getItem("email");
        if (!email) {
            alert("Silakan login dulu");
            return;
        }

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/book/like`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    slug: book.slug,
                    user: email,
                }),
            });

            if (!res.ok) throw new Error("Gagal like buku");

            console.log("Liked book:", book.title, "by", email);
        } catch (err) {
            console.error(err);
            alert("Gagal like buku");
        }
    };


    return (
        <Link
            href={`/books/${book.slug}`}
            className="group relative block bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
        >
            {/* Bookmark hanya tampil kalau sudah bookmarked */}
            {showBookmark &&(book.bookmarked || true) && (
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleSave(e);
                    }}
                    aria-label="Saved book"
                    title="Bookmarked"
                    className={`
      absolute top-2 right-2 z-10 rounded-full 
      bg-white/90 dark:bg-gray-900/80 p-2 shadow
      opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity`}
                >
                    <Bookmark
                        className={`w-6 h-6 cursor-pointer transition-colors
                        ${book.bookmarked
                                ? "fill-yellow-400 text-yellow-400"
                                : "fill-none text-gray-400 hover:text-yellow-400 hover:fill-yellow-400"}`}
                    />
                </button>
            )}
            {/* Cover */}
            <div className="aspect-[3/4] bg-gray-100 dark:bg-gray-700 overflow-hidden">
                <img
                    src={book.coverUrl}
                    alt={book.title}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                />
            </div>

            {/* Info */}
            <div className="p-3">
                <h3 className="font-semibold text-sm line-clamp-2">
                    {book.title}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                    {book.author}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                    {book.bookmarked}
                </p>

            </div>
            <div className="absolute bottom-3 right-3 flex items-center space-x-2 z-10">
                <button
                    onClick={(e) => handleLike(e, book.slug)}
                    className="flex items-center space-x-1 bg-white/90 dark:bg-gray-900/80 p-2 rounded-full shadow hover:bg-red-50 dark:hover:bg-red-900 transition-colors cursor-pointer"
                    title="Like Buku"
                >
                    <Heart className="w-5 h-5 text-red-500 hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {book.totalFavorites || 0}
                    </span>
                </button>
            </div>



        </Link>
    );
}
