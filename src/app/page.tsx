import React from "react";
import Image from "next/image";
import Link from "next/link";

// async function getInfo() {
//   const res = await fetch("/api/information");
//   if (!res.ok) {
//     throw new Error("Failed to fetch info");
//   }
//   return res.json();
// }
export default async function Home() {
  // const data = await getInfo();
  // console.log(data);
  const lastUpdated = new Date().toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
  });

  return (
    <main className="min-h-screen">
      <div className=" w-full  rounded-xl flex flex-col items-center mt-20">
        <Image
          src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80"
          alt="Blog Hero"
          width={400}
          height={250}
          className="rounded-lg mb-6 shadow-md object-cover"
          priority
        />
        {/* <h2 className="text-4xl font-extrabold text-indigo-700 mb-2 text-center">
          {data.name}
        </h2> */}
        <p className="text-lg text-gray-600 mb-2 text-center">
          Welcome to our mini blog app! Discover insightful articles and stay
          updated with the latest trends.
        </p>
        {/* <p className="mb-2 text-gray-500 text-center">
          <span className="font-semibold">Author:</span> {data.author}
        </p> */}
        <p className="mb-4 text-gray-400 text-sm text-center">
          Last updated: {lastUpdated}
        </p>
        <div className="mt-4 flex justify-center gap-4">
          <Link
            href="/blog"
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
          >
            View Blogs
          </Link>
          <Link
            href="/about"
            className="bg-gray-200 text-indigo-700 px-6 py-2 rounded-lg shadow hover:bg-gray-300 transition"
          >
            About Us
          </Link>
        </div>
      </div>
    </main>
  );
}
