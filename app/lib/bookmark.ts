// lib/bookmark.ts
export async function toggleBookmark(bookId: number) {
    const token = localStorage.getItem("access_token");

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/books/bookmark/${bookId}`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    if (!res.ok) {
        throw new Error("Failed to bookmark");
    }

    return res.json(); // optional response
}
