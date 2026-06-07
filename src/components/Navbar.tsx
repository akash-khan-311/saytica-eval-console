"use client";

import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Home, Users, Folder } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", icon: Home, href: "/" },
    { name: "Task Board", icon: Users, href: "/task-board" },
    { name: "Leader Board", icon: Folder, href: "/leaderboard" },
  ];

  return (
    <div className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 sm:px-6">
        <header className="py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3">
              <h1 className="font-semibold text-3xl border p-3 rounded-md text-gray-900">
                Saytica Console
              </h1>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;

                const isActive = pathname === item.href;

                return (
                  <button
                    key={item.name}
                    onClick={() => router.push(item.href)}
                    className={`
                      flex items-center cursor-pointer gap-2 px-4 py-2 rounded-lg text-sm font-medium transition
                      ${
                        isActive
                          ? "bg-gray-900 text-white"
                          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                      }
                    `}
                  >
                    <Icon size={16} />
                    {item.name}
                  </button>
                );
              })}
            </nav>

            {/* Mobile Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg border bg-white hover:bg-gray-50"
            >
              ☰
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden flex flex-col mt-3 border-t pt-3  gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      router.push(item.href);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`
                      flex  items-center gap-2 px-3 py-2 rounded-lg text-sm
                      ${
                        isActive
                          ? "bg-gray-900 text-white"
                          : "text-gray-600 hover:bg-gray-100"
                      }
                    `}
                  >
                    <Icon size={16} />
                    {item.name}
                  </button>
                );
              })}
            </div>
          )}
        </header>
      </div>
    </div>
  );
}
