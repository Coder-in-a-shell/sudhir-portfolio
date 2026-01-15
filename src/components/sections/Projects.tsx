"use client";

import { motion } from "framer-motion";
import { Folder, Shield, Terminal, Cloud } from "lucide-react";

const projects = [
    {
        title: "Kong Admin & Manager",
        description: "Deployed Kong Gateway on Kubernetes managing 100+ APIs. Developed custom Lua plugins, orchestrated secure traffic flow, and executed efficient migrations.",
        tags: ["Kong Gateway", "Kubernetes", "Lua", "API Security"],
        icon: Shield,
        color: "text-neon-cyan"
    },
    {
        title: "Platform Engineering Automation",
        description: "End-to-end automation of GCP project provisioning, GKE clusters, and ArgoCD pipelines using Terraform and Python.",
        tags: ["GCP", "Terraform", "GKE", "ArgoCD"],
        icon: Cloud,
        color: "text-neon-blue"
    },
    {
        title: "CognitoShield Agent",
        description: "AI agent detecting PII using Google Cloud DLP API to prevent data leakage in LLM workflows. Agent Builders Challenge entry.",
        tags: ["Vertex AI", "DLP API", "Python", "GenAI"],
        icon: Terminal,
        color: "text-neon-purple"
    }
];

export default function Projects() {
    return (
        <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
            <motion.h2
                className="text-3xl md:text-5xl font-bold mb-16 text-center bg-clip-text text-transparent bg-gradient-to-r from-neon-purple to-neon-blue"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                Featured Projects
            </motion.h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50, rotateX: 10 }}
                        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, type: "spring" }}
                        className="group relative p-8 rounded-2xl bg-card-bg border border-card-border hover:border-neon-cyan/50 transition-all duration-300 backdrop-blur-sm"
                    >
                        {/* Glow Effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-neon-purple/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />

                        <div className="relative z-10 flex flex-col h-full">
                            <div className="flex items-center justify-between mb-6">
                                <div className={`p-3 rounded-xl bg-background/50 border border-white/5 ${project.color}`}>
                                    <project.icon size={28} />
                                </div>
                            </div>

                            <h3 className="text-2xl font-bold mb-3 group-hover:text-neon-cyan transition-colors">
                                {project.title}
                            </h3>

                            <p className="text-foreground/70 font-light mb-6 flex-grow">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.tags.map(tag => (
                                    <span key={tag} className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-neon-blue">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
