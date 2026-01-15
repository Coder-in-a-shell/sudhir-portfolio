"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Float, OrbitControls } from "@react-three/drei";
import { useRef, useState, useMemo } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";

const skills = [
    "Kubernetes", "GCP", "AWS", "Terraform", "Docker",
    "Python", "TypeScript", "Next.js", "ArgoCD",
    "Vertex AI", "LangChain", "Node.js", "Go",
    "GitLab CI", "Kong", "SQL", "Linux"
];

function Word({ children, position, color }: { children: string, position: [number, number, number], color: string }) {
    const fontRef = useRef<THREE.Mesh>(null!);
    const [hovered, setHovered] = useState(false);

    useFrame(({ camera }) => {
        // Make text face camera
        if (fontRef.current) {
            fontRef.current.lookAt(camera.position);
        }
    });

    return (
        <Float floatIntensity={2} rotationIntensity={1}>
            <Text
                ref={fontRef}
                position={position}
                fontSize={0.5}
                color={hovered ? "#00f3ff" : color} // Neon cyan on hover
                anchorX="center"
                anchorY="middle"
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
            >
                {children}
            </Text>
        </Float>
    );
}

function Cloud({ count = 4, radius = 20 }) {
    const groupRef = useRef<THREE.Group>(null!);

    useFrame((state, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 0.1;
        }
    });

    // Create a cloud of words
    const words = useMemo(() => {
        const temp = [];
        // Spherical distribution
        const phiSpan = Math.PI * (3 - Math.sqrt(5));
        for (let i = 0; i < skills.length; i++) {
            const y = 1 - (i / (skills.length - 1)) * 2; // y goes from 1 to -1
            const radiusAtY = Math.sqrt(1 - y * y); // radius at y
            const theta = phiSpan * i;

            const x = Math.cos(theta) * radiusAtY;
            const z = Math.sin(theta) * radiusAtY;

            // Scale to radius
            temp.push({
                pos: new THREE.Vector3(x * radius, y * radius, z * radius),
                word: skills[i]
            });
        }
        return temp;
    }, [radius]);

    return (
        <group ref={groupRef}>
            {words.map((w, i) => (
                <Word key={i} position={[w.pos.x / 4, w.pos.y / 4, w.pos.z / 4]} color="#cccccc">
                    {w.word}
                </Word>
            ))}
        </group>
    );
}


export default function Skills() {
    return (
        <section id="skills" className="py-24 relative overflow-hidden h-[80vh]">
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
                    <ambientLight intensity={0.5} />
                    <group rotation={[0, 0, Math.PI / 4]}>
                        <Cloud />
                    </group>
                    <OrbitControls enableZoom={false} autoRotate={false} />
                </Canvas>
            </div>

            <div className="relative z-10 text-center pointer-events-none">
                <motion.h2
                    className="text-3xl md:text-5xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    Skills Universe
                </motion.h2>
                <p className="text-neon-cyan font-mono text-sm">(Try rotating the view - oh wait, it auto-rotates!)</p>
            </div>
        </section>
    );
}
