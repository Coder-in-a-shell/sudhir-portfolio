"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Github } from "lucide-react";
import Link from "next/link";

export default function Contact() {
    return (
        <section id="contact" className="py-24 px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="p-12 rounded-3xl bg-gradient-to-b from-card-bg to-transparent border border-card-border"
                >
                    <h2 className="text-4xl md:text-6xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-neon-cyan to-neon-purple leading-tight">
                        Ready to Build <br /> The Future?
                    </h2>
                    <p className="text-lg text-foreground/70 mb-12 max-w-2xl mx-auto font-light">
                        I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
                    </p>

                    <div className="flex flex-wrap justify-center gap-6">
                        <Link
                            href="mailto:jaiswalsudhir2944@gmail.com"
                            className="px-8 py-4 rounded-full bg-neon-blue/10 border border-neon-blue/20 text-neon-blue hover:bg-neon-blue hover:text-white transition-all duration-300 font-mono flex items-center gap-3"
                        >
                            <Mail size={20} />
                            Send Email
                        </Link>
                        <Link
                            href="https://www.linkedin.com/in/sudhir-jaiswal-1391a41b7/"
                            className="px-8 py-4 rounded-full bg-card-bg border border-white/10 hover:border-white/30 transition-all duration-300 flex items-center gap-3"
                        >
                            <Linkedin size={20} />
                            LinkedIn
                        </Link>
                        <Link
                            href="https://github.com/Coder-in-a-shell"
                            className="px-8 py-4 rounded-full bg-card-bg border border-white/10 hover:border-white/30 transition-all duration-300 flex items-center gap-3"
                        >
                            <Github size={20} />
                            GitHub
                        </Link>
                    </div>
                </motion.div>

                <footer className="mt-20 text-sm text-foreground/30 font-mono">
                    © {new Date().getFullYear()} Sudhir Jaiswal. Built with Next.js, R3F & Tailwind.
                </footer>
            </div>
        </section>
    );
}
