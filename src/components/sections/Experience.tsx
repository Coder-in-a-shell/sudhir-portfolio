"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
    {
        company: "Searce Inc",
        role: "Cloud Engineer",
        period: "Apr 2024 – Present",
        description: [
            "Architected AI applications using ADK and LangGraph on Vertex AI.",
            "Built scalable RAG pipelines with Pub/Sub and Vector Search.",
            "Developed SRE Agents for automated Root Cause Analysis (RCA).",
            "Managed multi-cloud infrastructure (GCP, AWS) using Terraform.",
            "Deployed Kong Gateway on Kubernetes with custom plugins."
        ]
    },
    {
        company: "Madeline & Co",
        role: "SDE Intern",
        period: "Jan 2024 – Apr 2024",
        description: [
            "Built responsive UI with Next.js, Shadcn, and Tailwind.",
            "Integrated GenAI features for enhanced user experience.",
            "Optimized global state management with TanStack Query."
        ]
    }
];

export default function Experience() {
    return (
        <section id="experience" className="py-24 relative z-10">
            <div className="max-w-4xl mx-auto px-6">
                <motion.h2
                    className="text-3xl md:text-5xl font-bold mb-16 text-center bg-clip-text text-transparent bg-gradient-to-r from-neon-blue to-neon-cyan"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    Experience
                </motion.h2>

                <div className="space-y-12 relative before:content-[''] before:absolute before:left-[19px] md:before:left-1/2 before:top-0 before:bottom-0 before:w-px before:bg-card-border">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className={`flex flex-col md:flex-row gap-8 items-start relative ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                }`}
                        >
                            {/* Icon Node */}
                            <div className="absolute left-0 md:left-1/2 -translate-x-[2px] md:-translate-x-1/2 w-10 h-10 rounded-full bg-background border-2 border-neon-blue flex items-center justify-center z-10 shadow-[0_0_10px_rgba(47,128,237,0.5)]">
                                <Briefcase className="w-5 h-5 text-neon-blue" />
                            </div>

                            {/* Content Card */}
                            <div className="ml-12 md:ml-0 md:w-[calc(50%-40px)] p-6 rounded-xl bg-card-bg border border-card-border hover:border-neon-cyan/30 transition-colors">
                                <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                                <h4 className="text-neon-cyan font-mono mb-2">{exp.company}</h4>
                                <p className="text-sm text-foreground/50 mb-4 font-mono">{exp.period}</p>
                                <ul className="space-y-2">
                                    {exp.description.map((item, i) => (
                                        <li key={i} className="text-sm text-foreground/80 font-light flex items-start gap-2">
                                            <span className="text-neon-purple mt-1">▹</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
