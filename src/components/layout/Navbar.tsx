"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { logoutAdmin } from "@/app/actions/logout";

export function Navbar() {
    const pathname = usePathname();
    const isLecture = pathname?.startsWith("/admin");
    const isStudent = pathname?.startsWith("/batches");
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <nav className="border-b bg-white dark:bg-gray-950 sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl" onClick={closeMenu}>
                    <BookOpen className="h-6 w-6 text-blue-600" />
                    <span className="truncate max-w-[150px] sm:max-w-none">A.K. Giri Physics</span>
                    {isLecture && (
                        <span className="hidden sm:inline-block ml-2 px-2 py-0.5 text-xs font-semibold bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300 rounded-full">
                            Lecture
                        </span>
                    )}
                    {isStudent && (
                        <span className="hidden sm:inline-block ml-2 px-2 py-0.5 text-xs font-semibold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 rounded-full">
                            Student
                        </span>
                    )}
                </Link>

                {/* Mobile Menu Button */}
                <div className="flex items-center gap-2 md:hidden">
                    <ThemeToggle />
                    <button
                        onClick={toggleMenu}
                        className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-6">
                    {isLecture && (
                        <span className="px-2 py-0.5 text-xs font-semibold bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300 rounded-full">
                            Lecture
                        </span>
                    )}
                    {isStudent && (
                        <span className="px-2 py-0.5 text-xs font-semibold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 rounded-full">
                            Student
                        </span>
                    )}

                    {isLecture && (
                        <button
                            onClick={async () => {
                                await logoutAdmin();
                                window.location.href = "/admin/login";
                            }}
                            className="text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 px-3 py-1.5 rounded-lg transition-colors"
                        >
                            Logout
                        </button>
                    )}
                    <Link href="/batches" className="text-sm font-medium hover:text-blue-600 transition-colors">
                        Batches
                    </Link>
                    <ThemeToggle />
                </div>
            </div>

            {/* Mobile Navigation Dropdown */}
            {isMenuOpen && (
                <div className="md:hidden border-t bg-white dark:bg-gray-950 px-4 py-4 shadow-lg animate-in slide-in-from-top-5 duration-200">
                    <div className="flex flex-col space-y-4">
                        <div className="flex items-center justify-between pb-4 border-b dark:border-gray-800">
                            <span className="text-sm font-medium text-gray-500">Current Mode:</span>
                            {isLecture ? (
                                <span className="px-2 py-1 text-xs font-semibold bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300 rounded-full">
                                    Lecture
                                </span>
                            ) : isStudent ? (
                                <span className="px-2 py-1 text-xs font-semibold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 rounded-full">
                                    Student
                                </span>
                            ) : (
                                <span className="text-sm text-gray-400">Guest</span>
                            )}
                        </div>

                        <Link
                            href="/batches"
                            className="flex items-center py-2 text-base font-medium hover:text-blue-600 transition-colors"
                            onClick={closeMenu}
                        >
                            View Batches
                        </Link>

                        <div className="pt-4 border-t dark:border-gray-800">
                            {isLecture ? (
                                <button
                                    onClick={async () => {
                                        await logoutAdmin();
                                        window.location.href = "/admin/login";
                                    }}
                                    className="w-full flex items-center justify-center py-2.5 text-sm font-medium text-red-600 bg-red-50 dark:bg-red-900/20 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                                >
                                    Log Out
                                </button>
                            ) : (
                                <Link
                                    href="/admin/login"
                                    onClick={closeMenu}
                                    className="block w-full text-center py-2.5 text-sm font-medium text-gray-500 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
                                >
                                    Lecture Login
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
