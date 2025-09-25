// // src/lib/posts.ts
// export type Post = {
//   slug: string;
//   title: string;
//   content: string;
//   author: string;
//   publishedAt: string; // ISO date
// };

// export const posts: Post[] = [
//   {
//     slug: "hello-world",
//     title: "Hello World",
//     content:
//       "This is a dummy paragraph for the Hello World post. Next.js App Router makes nested layouts easy.",
//     author: "Aman Sharma",
//     publishedAt: "2025-01-05",
//   },
//   {
//     slug: "learning-nextjs",
//     title: "Learning Next.js",
//     content:
//       "A short guide with dummy content about how to structure pages and use the App Router.",
//     author: "Aman Sharma",
//     publishedAt: "2025-02-14",
//   },
//   {
//     slug: "react-patterns",
//     title: "React Patterns",
//     content: "Common React patterns explained with small dummy examples and descriptions.",
//     author: "Aman Sharma",
//     publishedAt: "2025-03-03",
//   },
//   {
//     slug: "deploying-to-vercel",
//     title: "Deploying to Vercel",
//     content: "A walkthrough (dummy) on deploying Next.js apps to Vercel and best practices.",
//     author: "Aman Sharma",
//     publishedAt: "2025-04-20",
//   },
//   {
//     slug: "ssr-vs-ssg",
//     title: "SSR vs SSG",
//     content: "Explaining Server-side Rendering and Static Site Generation in concise dummy text.",
//     author: "Aman Sharma",
//     publishedAt: "2025-05-10",
//   },
// ];

// export function getAllPosts() {
//   return posts;
// }

// export function getPostBySlug(slug: string) {
//   return posts.find((p) => p.slug === slug) ?? null;
// }
