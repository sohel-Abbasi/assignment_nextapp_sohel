// src/app/blog/page.tsx
import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Blog - Next.js Assignment",
  description: "A simple blog listing with dynamic slugs",
};

async function getAllPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }
  return res.json();
}

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <div className=" min-h-screen text-center">
      <h1 className=" text-5xl text-gray-500 text-center my-4">Blogs</h1>
      <ul className="max-w-3xl mx-auto p-6">
        {posts.slice(0, 10).map((p: any) => (
          <li
            key={p.id}
            className="mb-3 rounded-[5px] p-3 bg-blue-500 text-white hover:bg-blue-400 cursor-pointer"
          >
            <Link href={`/blog/${p.id}`}>
              <strong>{p.title}</strong>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
