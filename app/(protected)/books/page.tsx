"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import BookCard, { Book } from "@/components/BookCard";

type Mode = "TRENDING" | "SEARCH";

export default function BooksPage() {
    const [search, setSearch] = useState("");
    const [mode, setMode] = useState<Mode>("TRENDING");

    const [trendingBooks, setTrendingBooks] = useState<Book[]>([]);
    const [searchBooks, setSearchBooks] = useState<Book[]>([]);

    const [page, setPage] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);

    const loadMoreRef = useRef<HTMLDivElement | null>(null);
    const observer = useRef<IntersectionObserver | null>(null);

    const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
    const limit = 20;

    // =========================
    // FETCH TRENDING
    // =========================
    const fetchTrending = async (pageNum: number) => {
        setLoading(true);
        try {
            const res = await fetch(
                `${BASE_URL}/books/trendingSubscribe?page=${pageNum}&limit=${limit}`
            );
            const data = await res.json();
            const list: Book[] = Array.isArray(data) ? data : [];

            setTrendingBooks(prev =>
                pageNum === 0 ? list : [...prev, ...list]
            );

            setHasMore(list.length === limit);
        } catch {
            setHasMore(false);
        } finally {
            setLoading(false);
        }
    };

    // =========================
    // FETCH SEARCH
    // =========================
    const fetchSearch = async (keyword: string) => {
        setLoading(true);
        try {
            const res = await fetch(
                `${BASE_URL}/books/search?q=${encodeURIComponent(keyword)}`
            );
            const data = await res.json();
            setSearchBooks(Array.isArray(data) ? data : []);
        } finally {
            setLoading(false);
        }
    };

    // =========================
    // INITIAL LOAD
    // =========================
    useEffect(() => {
        fetchTrending(0);
    }, []);

    // =========================
    // SEARCH DEBOUNCE
    // =========================
    useEffect(() => {
        const timer = setTimeout(() => {
            if (search.trim() === "") {
                // 🔥 HARD RESET
                setMode("TRENDING");
                setTrendingBooks([]);
                setPage(0);
                setHasMore(true);
                fetchTrending(0);
            } else {
                setMode("SEARCH");
                setSearchBooks([]);
                fetchSearch(search);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [search]);

    // =========================
    // OBSERVER CALLBACK
    // =========================
    const onIntersect = useCallback(
        (entries: IntersectionObserverEntry[]) => {
            if (
                entries[0].isIntersecting &&
                !loading &&
                hasMore &&
                mode === "TRENDING"
            ) {
                setPage(prev => prev + 1);
            }
        },
        [loading, hasMore, mode]
    );

    // =========================
    // INIT / RESET OBSERVER
    // =========================
    useEffect(() => {
        if (mode !== "TRENDING") return;

        observer.current?.disconnect();

        observer.current = new IntersectionObserver(onIntersect);

        if (loadMoreRef.current) {
            observer.current.observe(loadMoreRef.current);
        }

        return () => observer.current?.disconnect();
    }, [mode, onIntersect]);

    // =========================
    // FETCH NEXT PAGE
    // =========================
    useEffect(() => {
        if (mode !== "TRENDING") return;
        if (page === 0) return;

        fetchTrending(page);
    }, [page, mode]);

    const booksToRender =
        mode === "SEARCH" ? searchBooks : trendingBooks;

    return (
        <section>
            <h1 className="text-2xl font-bold mb-6">Semua Buku</h1>

            <input
                type="text"
                placeholder="Cari buku..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="mb-6 w-full px-4 py-2 border rounded-md"
            />

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                {booksToRender.map(book => (
                    <BookCard key={book.slug} book={book} />
                ))}
            </div>

            {mode === "TRENDING" && (
                <div
                    ref={loadMoreRef}
                    className="h-16 flex justify-center items-center"
                >
                    {loading && <p>Loading...</p>}
                </div>
            )}
        </section>
    );
}
