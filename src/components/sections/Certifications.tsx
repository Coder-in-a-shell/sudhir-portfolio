"use client";

import { motion } from "framer-motion";
import { Award, Code2, Trophy, Cloud } from "lucide-react";

const certifications = [
    {
        title: "Google Cloud Certified Associate Cloud Engineer",
        issuer: "Google Cloud",
        year: "2026",
        icon: Cloud,
        link: "https://www.credly.com/badges/a3e75fb0-2dbf-456b-950f-18721e799754/public_url"
    },
    {
        title: "Agent Builders Challenge - Honourable Mention",
        issuer: "Google Cloud APAC",
        year: "2026",
        description: "CognitoShield: AI agent for PII protection",
        icon: Trophy,
        link: "https://marketing.trainocate.com/campaign/google-abc/"
    },
    {
        title: "400+ DSA Problems Solved",
        issuer: "LeetCode, GFG, Coding Ninjas",
        year: "Ongoing",
        icon: Code2,
        link: "https://leetcode.com/u/Coder_in_a_Shell/"
    }
];


export default function Certifications() {
    return (
        <section id="certifications" className="py-12 px-6 max-w-7xl mx-auto">
            <motion.h2
                className="text-3xl font-bold mb-12 text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                Achievements
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-6">
                {certifications.map((cert, index) => (
                    <motion.a
                        key={index}
                        href={cert.link}
                        target="_blank"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="p-6 rounded-xl bg-card-bg border border-card-border flex flex-col items-center text-center hover:bg-white/5 transition-colors cursor-pointer group"
                    >
                        <div className="p-4 rounded-full bg-neon-cyan/10 text-neon-cyan mb-4 group-hover:scale-110 transition-transform">
                            <cert.icon className="w-8 h-8" />
                        </div>
                        <h3 className="text-lg font-bold mb-2 group-hover:text-neon-cyan transition-colors">{cert.title}</h3>
                        <p className="text-sm text-foreground/60">{cert.issuer}</p>
                        {cert.description && <p className="text-xs text-foreground/40 mt-2">{cert.description}</p>}
                    </motion.a>
                ))}
            </div>
        </section>
    )
}
