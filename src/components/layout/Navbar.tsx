"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";

const navLinks = [
    { name: "About", href: "/#about" },
    { name: "Experience", href: "/#experience" },
    { name: "Projects", href: "/#projects" },
    { name: "Skills", href: "/#skills" },
    { name: "Resume", href: "/resume" },
    { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md border-b",
                scrolled
                    ? "bg-background/80 border-card-border py-6"
                    : "bg-transparent border-transparent py-8"
            )}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <Link
                    href="/"
                    className="text-2xl font-bold font-mono tracking-tighter hover:text-neon-cyan transition-colors"
                >
                    SJ<span className="text-neon-cyan">.</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-base font-medium text-foreground/80 hover:text-neon-cyan transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Social Icons (Desktop) */}
                <div className="hidden md:flex items-center gap-4">
                    <Link href="https://github.com/Coder-in-a-shell" target="_blank" className="hover:text-neon-purple transition-colors">
                        <Github size={20} />
                    </Link>
                    <Link href="https://www.linkedin.com/in/sudhir-jaiswal-1391a41b7/" target="_blank" className="hover:text-neon-blue transition-colors">
                        <Linkedin size={20} />
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-foreground hover:text-neon-cyan transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-background/95 backdrop-blur-xl border-b border-card-border overflow-hidden"
                    >
                        <div className="flex flex-col items-center py-8 gap-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-lg font-medium hover:text-neon-cyan transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="flex gap-6 mt-4">
                                <Link href="https://github.com/Coder-in-a-shell" target="_blank" className="hover:text-neon-purple">
                                    <Github size={24} />
                                </Link>
                                <Link href="https://www.linkedin.com/in/sudhir-jaiswal-1391a41b7/" target="_blank" className="hover:text-neon-blue">
                                    <Linkedin size={24} />
                                </Link>
                                <Link href="mailto:jaiswalsudhir2944@gmail.com" className="hover:text-neon-cyan">
                                    <Mail size={24} />
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
