import React from "react";

const about = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 ">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
            About Us
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
            Welcome to our Next.js blog application! This is a modern,
            responsive web application built with the latest technologies.
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
            We are passionate about creating exceptional user experiences and
            leveraging cutting-edge tools like Tailwind CSS for beautiful,
            maintainable styling.
          </p>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 mt-8">
            <h2 className="text-2xl font-semibold text-blue-800 dark:text-blue-300 mb-4">
              Our Features
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li>Modern React with Next.js 15</li>
              <li>TypeScript for type safety</li>
              <li>Tailwind CSS for styling</li>
              <li>Responsive design</li>
              <li>Dark mode support</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default about;
