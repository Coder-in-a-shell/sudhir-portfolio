import StarBackground from "@/components/3d/StarBackground";
import Navbar from "@/components/layout/Navbar";
import { Download } from "lucide-react";

export default function ResumePage() {
    return (
        <main className="relative min-h-screen selection:bg-neon-cyan/20">
            <StarBackground />
            <Navbar />

            <div className="pt-32 pb-12 px-6 max-w-7xl mx-auto flex flex-col items-center min-h-screen">
                <div className="w-full flex justify-between items-center mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold font-mono">
                        Resume<span className="text-neon-cyan">.</span>
                    </h1>
                    <a
                        href="https://drive.google.com/file/d/1jEYcb24ITWs-oTKxrrylNgvtmQMJZuqs/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3 bg-neon-cyan/10 border border-neon-cyan/50 rounded-lg text-neon-cyan hover:bg-neon-cyan/20 transition-all font-medium"
                    >
                        <Download size={20} />
                        Download PDF
                    </a>
                </div>

                <div className="w-full flex-grow h-[800px] bg-card-bg/50 backdrop-blur-sm border border-card-border rounded-xl overflow-hidden shadow-2xl relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 to-neon-blue/5 opacity-50 z-0 pointer-events-none" />

                    <iframe
                        src="https://drive.google.com/file/d/1jEYcb24ITWs-oTKxrrylNgvtmQMJZuqs/preview"
                        width="100%"
                        height="100%"
                        className="relative z-10 w-full h-full border-0"
                        allow="autoplay"
                        title="Resume Preview"
                    ></iframe>
                </div>
            </div>
        </main>
    );
}
