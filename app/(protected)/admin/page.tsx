"use client";

import { useEffect, useState } from "react";
import BookCard, { Book } from "@/components/BookCard";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function AdminPage() {
    const [books, setBooks] = useState<Book[]>([]);
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [previewBook, setPreviewBook] = useState<Book | null>(null);

    const emptyBook: Book = {
        id: 0,
        slug: "",
        title: "",
        author: "",
        coverUrl: "",
        pdfUrl: "",
        totalReads: 0,
        totalBookmarks: 0,
        totalFavorites: 0,
    };

    const [form, setForm] = useState<Book>(emptyBook);

    /* =========================
        LOAD DATA (OPTIONAL)
       ========================= */
    useEffect(() => {
        // kalau sudah ada endpoint get
        // fetch(`${API_BASE}/books`)
        //   .then(res => res.json())
        //   .then(setBooks);
    }, []);

    /* =========================
        FORM HANDLER
       ========================= */
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    /* =========================
        CREATE / UPDATE
       ========================= */
    const handleSubmit = async () => {
        const payload = [form]; // ⚠️ sesuai request: ARRAY

        const url =
            editingIndex === null
                ? `${API_BASE}/books/create`
                : `${API_BASE}/books/update`;

        await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        if (editingIndex === null) {
            setBooks([...books, form]);
        } else {
            const updated = [...books];
            updated[editingIndex] = form;
            setBooks(updated);
        }

        setForm(emptyBook);
        setEditingIndex(null);
    };

    /* =========================
            DELETE
       ========================= */
    const handleDelete = async (index: number) => {
        const payload = [books[index]];

        await fetch(`${API_BASE}/books/delete`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        setBooks(books.filter((_, i) => i !== index));
    };

    const handleEdit = (book: Book, index: number) => {
        setForm(book);
        setEditingIndex(index);
    };

    /* =========================
            UI
       ========================= */
    return (
        <div className="p-6 space-y-8">
            <h1 className="text-2xl font-bold">📚 Admin Books</h1>

            {/* ================= FORM ================= */}
            <div className="bg-white p-6 rounded-xl shadow space-y-4">
                <h2 className="font-semibold">
                    {editingIndex === null ? "Create Book" : "Update Book"}
                </h2>

                <div className="grid grid-cols-2 gap-4">
                    <input
                        name="slug"
                        placeholder="Slug"
                        value={form.slug}
                        onChange={handleChange}
                        className="border p-2 rounded"
                    />
                    <input
                        name="title"
                        placeholder="Title"
                        value={form.title}
                        onChange={handleChange}
                        className="border p-2 rounded"
                    />
                    <input
                        name="author"
                        placeholder="Author"
                        value={form.author}
                        onChange={handleChange}
                        className="border p-2 rounded"
                    />
                    <input
                        name="coverUrl"
                        placeholder="Cover URL"
                        value={form.coverUrl}
                        onChange={handleChange}
                        className="border p-2 rounded col-span-2"
                    />
                    <input
                        name="pdfUrl"
                        placeholder="PDF URL"
                        value={form.pdfUrl}
                        onChange={handleChange}
                        className="border p-2 rounded col-span-2"
                    />
                </div>

                <button
                    onClick={handleSubmit}
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                >
                    {editingIndex === null ? "Create" : "Update"}
                </button>
            </div>

            {/* ================= TABLE ================= */}
            <div className="bg-white rounded-xl shadow overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3 text-left">Title</th>
                            <th className="p-3">Author</th>
                            <th className="p-3">Slug</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {books.map((book, index) => (
                            <tr key={index} className="border-t">
                                <td className="p-3">{book.title}</td>
                                <td className="p-3">{book.author}</td>
                                <td className="p-3">{book.slug}</td>
                                <td className="p-3 flex gap-2">
                                    <button
                                        onClick={() => handleEdit(book, index)}
                                        className="px-3 py-1 border rounded"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(index)}
                                        className="px-3 py-1 border text-red-500 rounded"
                                    >
                                        Delete
                                    </button>
                                    <button
                                        onClick={() => setPreviewBook(book)}
                                        className="px-3 py-1 border rounded"
                                    >
                                        Preview
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* ================= PREVIEW MODAL ================= */}
            {previewBook && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-xl w-[280px] relative">
                        <button
                            onClick={() => setPreviewBook(null)}
                            className="absolute top-2 right-2 text-gray-500"
                        >
                            ✕
                        </button>

                        <BookCard book={previewBook} showBookmark={false} />
                    </div>
                </div>
            )}
        </div>
    );
}
