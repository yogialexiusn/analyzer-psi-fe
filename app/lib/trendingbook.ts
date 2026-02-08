export async function getTrendingBooks(limit = 10) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/books/trending?limit=${limit}`,
      { next: { revalidate: 60 } }
    );

    if (!res.ok) {
      return []; // fallback aman
    }

    return res.json();
  } catch (error) {
    console.error("Trending fetch error:", error);
    return []; // fallback
  }
}
