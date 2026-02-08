import { Book } from "@/components/BookCard";

const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function getBooks(): Promise<Book[]> {
    const res = await fetch(`${API_URL}/api/books`, {
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error("Failed to fetch books");
    }

    return res.json();
}

export async function getBookBySlug(slug: string): Promise<Book | null> {
    const res = await fetch(`${API_URL}/books/${slug}`, {
        cache: "no-store",
    });

    if (!res.ok) {
        return null;
    }

    return res.json();
}
