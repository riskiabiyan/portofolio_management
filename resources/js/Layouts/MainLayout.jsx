import React from "react";
import { Link, usePage } from "@inertiajs/react";

export default function MainLayout({ children }) {
    const currentPath = usePage().url.split("?")[0];

    const navItems = [
        { label: "Dashboard", href: "/" },
        { label: "Projects", href: "/all-projects" },
        { label: "Code Documentation", href: "/code-documentation" },
        { label: "Design Gallery", href: "/design-gallery" },
    ];

    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
            <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 py-3 sm:py-4 px-4 sm:px-6">
               
                <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:justify-between items-center gap-3 sm:gap-0">
   
                    <div className="flex items-center gap-2 sm:gap-3">
                        <img
                            src="/img/logo.png"
                            alt="My Portofolio logo"
                            className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg object-contain"
                        />
                        <span className="font-bold text-lg sm:text-xl text-blue-400"></span>
                    </div>
                    
                    <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 sm:gap-10 text-sm sm:text-base font-medium">
                        {navItems.map((item) => {
                            const isActive = currentPath === item.href;

                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className={`transition-colors ${
                                        isActive ? "text-blue-400" : "text-slate-300 hover:text-white"
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl w-full mx-auto px-6 py-10 flex-1">
                {children}
            </main>

            <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
                <span className="inline-flex items-center gap-2">
                    <span>&copy; {new Date().getFullYear()} Riski Abiyantoro. Built with React, Laravel, and Inertia.js.</span>
                </span>
            </footer>
        </div>
    );
}