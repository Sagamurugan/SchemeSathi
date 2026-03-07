'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Navbar({ links }) {
    const [menuOpen, setMenuOpen] = useState(false);

    const defaultLinks = [
        { href: '/', label: 'Home' },
        { href: '/find', label: 'Find Schemes' },
        { href: '/chat', label: 'AI Assistant' },
        { href: '/about', label: 'About' },
    ];

    const navLinks = links || defaultLinks;

    return (
        <nav className="navbar">
            <Link href="/" className="navbar-brand">
                <span className="logo-icon">🏛️</span>
                <span className="brand-text">Scheme<span>Sathi</span></span>
            </Link>
            <div className="navbar-links">
                {navLinks.map(link => (
                    <Link key={link.href} href={link.href}>{link.label}</Link>
                ))}
            </div>
            <button
                className="mobile-menu-btn"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
            >
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            {menuOpen && (
                <div className="mobile-menu-overlay" onClick={() => setMenuOpen(false)}>
                    <div className="mobile-menu" onClick={e => e.stopPropagation()}>
                        {navLinks.map(link => (
                            <Link key={link.href} href={link.href} className="mobile-menu-link"
                                onClick={() => setMenuOpen(false)}>
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}
