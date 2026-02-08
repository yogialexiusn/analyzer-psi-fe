import Link from "next/link";
import { getTrendingBooks } from "./lib/trendingbook";
import { TrendingUp } from "lucide-react";

export default async function HomePage() {
  const books = await getTrendingBooks(10);

  return (
    <main>

      {/* ================= HERO ================= */}
      <section
        className="
          relative min-h-screen
          flex items-center justify-center
          bg-[url('../images/hero-bg.jpg')]
          bg-cover bg-center
        "
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/65"></div>

        {/* Content */}
        <div className="relative z-10 text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Baca Buku Gue dengan Ringan
          </h1>

          <p className="text-gray-200 max-w-2xl mx-auto">
            Akses ribuan buku digital, baca langsung dari browser tanpa download
            berat. Cepat, ringan, dan bisa lanjut dari halaman terakhir.
          </p>

          <div className="mt-8">
            <Link
              href="/books"
              className="
                inline-block
                px-8 py-4
                bg-white text-black font-semibold
                rounded-lg
                hover:bg-gray-200
                transition
              "
            >
              Mulai Membaca
            </Link>
          </div>
        </div>

        {/* Fade bottom (Netflix style) */}
        <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-black to-transparent"></div>
        {/* Elegant blue divider */}
        <div className="absolute bottom-0 w-full">
          <div
            className="
      h-[2px] w-full
      bg-gradient-to-r
      from-transparent
      via-blue-500
      to-transparent
      shadow-[0_0_20px_rgba(59,130,246,0.8)]
    "
          />
        </div>
      </section>

      {/* ================= TRENDING ================= */}
      <section className="bg-black py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="flex items-center justify-between mb-8">
            <h2 className="flex items-center text-2xl font-semibold space-x-2 text-white">
              <TrendingUp className="w-6 h-6 text-red-500" />
              <span>Buku Populer</span>
            </h2>

            <Link
              href="/books"
              className="text-sm font-medium text-gray-300 hover:text-white transition"
            >
              Lihat semua →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {books.map((book: any) => (
              <Link key={book.id} href={`/books/${book.slug}`} className="group">
                <div
                  className="
                    rounded-xl overflow-hidden
                    bg-white/5 backdrop-blur
                    border border-white/10
                    hover:border-white/30
                    transition
                  "
                >
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src={book.coverUrl}
                      alt={book.title}
                      className="
                        w-full h-full object-cover
                        group-hover:scale-105
                        transition-transform duration-300
                      "
                    />
                  </div>

                  <div className="p-3">
                    <p className="text-sm font-semibold text-white line-clamp-2">
                      {book.title}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {book.author}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}
