'use client';

import React, { useState } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Marketplace', href: '/marketplace' },
        { name: 'Chi siamo', href: '/about' },
    ];

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">

                    {/* Logo */}
                    <Link href="/" className="flex items-center cursor-pointer">
                        <div className="bg-brand-600 p-1.5 rounded-lg mr-2">
                            <ShoppingBag className="h-6 w-6 text-white" />
                        </div>
                        <span className="font-bold text-xl tracking-tight text-slate-900">Rotella.com</span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`text-sm font-medium transition-colors ${pathname === link.href ? 'text-brand-600' : 'text-gray-600 hover:text-brand-600'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop Auth/CTA */}
                    <div className="hidden md:flex items-center space-x-3">
                        <Link href="/login">
                            <Button variant="ghost">
                                Accedi
                            </Button>
                        </Link>
                        <Link href="/registrati">
                            <Button variant="primary">
                                Registrati
                            </Button>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 hover:text-gray-900 focus:outline-none"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-b border-gray-100 absolute w-full">
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${pathname === link.href ? 'bg-brand-50 text-brand-700' : 'text-gray-700 hover:bg-gray-50'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="pt-4 border-t border-gray-100 mt-2 flex flex-col space-y-3">
                            <Link href="/login">
                                <Button variant="ghost" fullWidth onClick={() => setIsOpen(false)}>Accedi</Button>
                            </Link>
                            <Link href="/registrati">
                                <Button variant="primary" fullWidth onClick={() => setIsOpen(false)}>Registrati</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
