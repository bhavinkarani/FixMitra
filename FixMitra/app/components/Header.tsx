"use client";

import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-teal-100 bg-gradient-to-r from-white to-slate-50 shadow-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity active:opacity-70">
          <div className="flex items-center gap-1 font-bold text-xl md:text-2xl">
            <span className="text-teal-700">FIX</span>
            <span className="text-amber-600">MITRA</span>
          </div>
          <div className="text-xs md:text-sm text-gray-600 font-medium">Your Handy Buddy</div>
        </Link>
        <nav className="flex gap-6 md:gap-8">
          <Link href="/services" className="text-sm font-medium text-gray-700 hover:text-teal-700 hover:underline hover:underline-offset-4 active:text-teal-900 transition-all duration-200">
            Services
          </Link>
          <Link href="/about" className="text-sm font-medium text-gray-700 hover:text-teal-700 hover:underline hover:underline-offset-4 active:text-teal-900 transition-all duration-200">
            About
          </Link>
          <Link href="/contact" className="text-sm font-medium text-gray-700 hover:text-teal-700 hover:underline hover:underline-offset-4 active:text-teal-900 transition-all duration-200">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
