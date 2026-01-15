"use client";

import { motion } from "framer-motion";
import { Building2, Cloud, Brain, Shield } from "lucide-react";

export default function About() {
    return (
        <section id="about" className="py-24 relative z-10">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-neon-cyan to-neon-purple">
                        Identity
                    </h2>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 text-lg text-foreground/80 font-light">
                            <p>
                                I am a specialized <span className="text-neon-cyan font-medium">Cloud & Platform Engineer</span> with a deep focus on building scalable infrastructure and intelligent automation systems.
                            </p>
                            <p>
                                My work bridges the gap between traditional DevOps and modern <span className="text-neon-purple font-medium">Generative AI</span>. I architect secure, multi-cloud environments while designing autonomous agents that enhance operational efficiency.
                            </p>
                            <p>
                                From orchestrating Kubernetes clusters to finetuning RAG pipelines, I build systems that are not just robust, but intelligent.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { icon: Cloud, label: "Cloud Automation", color: "text-neon-cyan" },
                                { icon: Building2, label: "Platform Eng", color: "text-neon-blue" },
                                { icon: Brain, label: "AI Agents & RAG", color: "text-neon-purple" },
                                { icon: Shield, label: "Security & SRE", color: "text-emerald-400" },
                            ].map((item, index) => (
                                <motion.div
                                    key={item.label}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="p-6 rounded-2xl bg-card-bg border border-card-border backdrop-blur-sm hover:border-neon-blue/50 transition-colors flex flex-col items-center justify-center gap-4 text-center group"
                                >
                                    <item.icon className={`w-10 h-10 ${item.color} group-hover:scale-110 transition-transform`} />
                                    <span className="font-mono text-sm">{item.label}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
