import { getBookBySlug } from "@/app/lib/detailbook";
import PdfViewerz from "@/components/PdfViewerz";


type PageProps = {
    params: Promise<{
        slug: string;
    }>;
};

export default async function BookDetailPage({ params }: PageProps) {
    const { slug } = await params; // ✅ WAJIB
    const book = await getBookBySlug(slug);

    if (!book) {
        return <div className="p-10">Buku tidak ditemukan</div>;
    }

    return (
        <main className="max-w-6xl mx-auto px-6 py-12">
            {/* Header */}
            <section className="mb-8">
                <h1 className="text-4xl font-bold leading-tight text-gray-900">
                    {book.title}
                </h1>
                <p className="mt-2 text-lg text-gray-500">
                    by <span className="font-medium text-gray-700">{book.author}</span>
                </p>
            </section>

            {/* Divider */}
            <div className="border-b border-gray-200 mb-8" />

            {/* PDF Container */}
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="w-full h-full">
                    <PdfViewerz
                        src={`${book.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                        slug={book.slug} // kirim judul buku
                    />
                </div>
            </section>
        </main>
    );

}
