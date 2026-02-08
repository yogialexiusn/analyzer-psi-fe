// components/Footer.tsx
export default function Footer() {
    return (
        <footer className="mt-16 border-t border-gray-200 dark:border-gray-800">
            <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm text-gray-500 dark:text-gray-400">
                © {new Date().getFullYear()} BookLibrary. Built for fast reading.
            </div>
        </footer>
    );
}
