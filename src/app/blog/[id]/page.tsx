import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

interface Post {
  id: number;
  title: string;
  body: string;
}

export async function generateStaticParams() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts: Post[] = await res.json();
  return posts.slice(0, 10).map((post) => ({
    id: post.id.toString(),
  }));
}

async function getPost(id: string) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  if (!res.ok) {
    return null;
  }
  return res.json();
}

export async function generateMetadata({ params }: { params: { id: string } }) {
  const post = await getPost(params.id);
  if (!post) {
    return {
      title: "Post not found",
      description: "The requested blog post was not found.",
    };
  }

  return {
    title: post.title,
    description: post.body,
  };
}

export default async function PostPage({ params }: { params: { id: string } }) {
  const post: Post | null = await getPost(params.id);

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto min-h-screen  my-5">
      <div className="shadow-md p-6  mt-36 bg-gradient-to-r from-blue-900 to-blue-700 text-white rounded-lg">
        <h1 className="text-4xl font-bold mb-4 ">{post.title}</h1>
        <p className="text-lg leading-relaxed ">{post.body}</p>

        <div className="mt-8">
          <Link href="/blog" className="hover:underline">
            ← Back to Blog
          </Link>
        </div>
      </div>
    </article>
  );
}
