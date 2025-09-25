"use client";
import React, { useState } from "react";
import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/blog", label: "Blog" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-blue-500 w-full p-4 flex justify-between items-center">
      <div className="text-2xl text-white ml-2">Blog App</div>
      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-6 text-white mr-4">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </div>
      {/* Hamburger Icon */}
      <button
        className="md:hidden flex items-center text-white mr-2"
        onClick={() => setOpen(!open)}
        aria-label="Open navigation"
      >
        <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
          <path
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>
      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-16 left-0 w-full bg-blue-600 flex flex-col items-center gap-6 py-6 z-50 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white text-lg"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
