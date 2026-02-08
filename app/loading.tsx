export default function LoadingHome() {
    return (
        <main className="max-w-7xl mx-auto px-6 py-16">
            <section className="mb-16 text-center">
                <div className="h-10 w-96 mx-auto bg-gray-200 dark:bg-gray-800 rounded mb-4 animate-pulse" />
                <div className="h-4 w-2/3 mx-auto bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
            </section>

            <section>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div
                            key={i}
                            className="h-56 rounded-xl bg-gray-200 dark:bg-gray-800 animate-pulse"
                        />
                    ))}
                </div>
            </section>
        </main>
    );
}
