import { getPosts } from "@/lib/api";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Artículos sobre desarrollo web, Django, React y más.",
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-4xl font-bold">Blog</h1>
      <p className="mt-2 text-gray-600">
        Artículos sobre desarrollo web y tecnología.
      </p>

      {posts.length === 0 ? (
        <p className="mt-12 text-center text-gray-500">
          Próximamente nuevos artículos...
        </p>
      ) : (
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {posts.map((post) => (
            <a
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group rounded-xl border border-gray-200 p-6 transition-all hover:border-blue-300 hover:shadow-md"
            >
              <time className="text-sm text-gray-500">
                {new Date(post.created_at).toLocaleDateString("es-ES", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <h2 className="mt-2 text-xl font-semibold group-hover:text-blue-600 transition-colors">
                {post.title}
              </h2>
              <p className="mt-2 text-gray-600 line-clamp-3">{post.excerpt}</p>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
