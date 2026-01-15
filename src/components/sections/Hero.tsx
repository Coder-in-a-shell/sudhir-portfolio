"use client";

import { motion } from "framer-motion";
import HeroScene from "../3d/HeroScene";
import { ChevronDown } from "lucide-react";

export default function Hero() {
    return (
        <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* 3D Background specifically for Hero */}
            <HeroScene />

            {/* Content Overlay */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="text-neon-cyan font-mono text-sm md:text-base tracking-widest mb-4">
                        HELLO WORLD, I AM
                    </h2>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/50">
                        Sudhir Jaiswal
                    </h1>
                    <div className="h-1 w-24 bg-neon-purple mx-auto mb-8 rounded-full shadow-[0_0_15px_rgba(188,19,254,0.5)]" />

                    <p className="text-lg md:text-2xl text-foreground/80 font-light max-w-2xl mx-auto leading-relaxed">
                        Cloud • Platform • GenAI Engineer
                    </p>

                    <p className="mt-4 text-sm md:text-base text-neon-blue font-mono">
                        Architecting Scalable Infrastructure & Intelligent Agents
                    </p>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
                <ChevronDown className="text-foreground/50 w-8 h-8" />
            </motion.div>
        </section>
    );
}
