import type { Metadata } from "next";
import { getAllPostsMeta } from "@/lib/posts";
import { SearchResults } from "@/components/search-results";

export const metadata: Metadata = {
  title: "Search Articles",
  description: "Search AlexxTech tutorials on AI, web development, JavaScript, Next.js and Node.js.",
};

// Always read the current published articles, so search never shows
// deleted posts or misses newly published ones.
export const revalidate = 0;

export default async function SearchPage() {
  const posts = await getAllPostsMeta();

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
          Search Articles
        </h1>
      </div>

      <SearchResults posts={posts} />
    </main>
  );
}
