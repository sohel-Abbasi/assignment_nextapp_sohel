// src/app/blog/not-found.tsx
import React from "react";
import Link from "next/link";

export default function BlogNotFound() {
  return (
    <div className="min-h-screen text-center mt-6">
      <h2>Blog — Page Not Found</h2>
      <p>The blog post you are looking for does not exist.</p>
      <p>
        <Link href="/blog">Return to blog index</Link>
      </p>
    </div>
  );
}
