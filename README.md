http://localhost:3000/verify?token=abcd1234
npm install react-pdf pdfjs-dist
Struktur Project Next.js untuk Library Buku

my-book-library/
├─ app/
│  ├─ layout.tsx                 # Layout global (header + footer)
│  ├─ page.tsx                   # Landing page → 10 buku pertama
│  ├─ auth/
│  │  ├─ login/page.tsx
│  │  ├─ register/page.tsx
│  │  └─ logout/page.tsx
│  ├─ books/
│  │  ├─ page.tsx                # List buku lengkap dengan search, filter, kategori
│  │  ├─ [id]/page.tsx           # Detail buku + PDF reader + bookmark halaman
│  │  ├─ favorite/page.tsx       # Buku favorit user
│  │  └─ add/page.tsx            # Optional, admin add buku
│  ├─ user/
│  │  └─ reading/page.tsx        # Halaman buku sedang dibaca user
│  └─ dashboard/                 # Optional, admin dashboard
│     ├─ layout.tsx
│     └─ page.tsx
├─ components/
│  ├─ Header.tsx
│  ├─ Footer.tsx
│  ├─ Sidebar.tsx
│  ├─ BookCard.tsx
│  ├─ BookFilter.tsx
│  ├─ SearchBar.tsx              # Search buku
│  ├─ PDFViewer.tsx              # Partial loading PDF viewer
│  ├─ FavoriteButton.tsx
│  └─ DarkModeToggle.tsx
├─ hooks/
│  ├─ useBooks.ts                # fetch list buku + filter + search
│  ├─ useFavorites.ts
│  ├─ useUser.ts
│  └─ useDarkMode.ts
├─ lib/
│  ├─ db.ts                      # Database client / Prisma
│  ├─ auth.ts                     # JWT/session helper
│  └─ offlineCache.ts             # Offline reading helper
├─ styles/
│  └─ globals.css
├─ public/
│  └─ books/                     # Folder cover + PDF file
├─ api/
│  ├─ auth/
│  │  ├─ login.ts
│  │  ├─ register.ts
│  │  └─ logout.ts
│  ├─ books/
│  │  ├─ index.ts                # GET list / POST add
│  │  └─ [id].ts                 # GET detail / PATCH / DELETE
│  └─ user/
│     ├─ reading.ts              # GET / PATCH halaman terakhir baca user
│     └─ favorites.ts            # GET / PATCH favorite buku user
├─ next.config.js
├─ tailwind.config.js
├─ postcss.config.js
├─ tsconfig.json
└─ package.json

Fitur & Flow Update

1. Login / Logout / Register
2. JWT / NextAuth.js + protect halaman /books/:id, /user/reading.
3. Landing Page → 10 buku pertama
4. Grid BookCard, lazy load buku berikutnya saat scroll.
5. Sidebar setelah login
6. Links: “All Books”, “Favorites”, “Currently Reading”, toggle dark mode.
7. Filter & Search
8. Filter: kategori (genre), favorite.
9. Search bar: judul / penulis.
10. Favorite & Like
11. Click tombol heart → update favorite di DB.
12. Bisa menampilkan total like per buku.
13. PDF Viewer Partial Loading
14. Gunakan react-pdf → load per halaman / chunk.
15. Bookmark halaman → simpan progress user di DB.
16. Offline reading → cache halaman PDF yang sudah dibuka (offlineCache.ts).
17. Dark Mode
19. Toggle di sidebar atau header, simpan preferensi di localStorage.
20. Bookmark & Last Read
21. Bisa lanjut baca dari halaman terakhir.

http://localhost:3000/verify?token=abcd1234
