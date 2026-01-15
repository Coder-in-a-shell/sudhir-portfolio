"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron, MeshDistortMaterial, Environment } from "@react-three/drei";
import * as THREE from "three";

function AnimatedSphere() {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame((state, delta) => {
        meshRef.current.rotation.y += delta * 0.1;
        meshRef.current.rotation.x += delta * 0.05;
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <Icosahedron args={[1, 4]} ref={meshRef} scale={2}>
                <MeshDistortMaterial
                    color="#2f80ed"
                    distort={0.4}
                    speed={2}
                    roughness={0.1}
                    metalness={0.8}
                    wireframe={true}
                />
            </Icosahedron>
            {/* Inner sphere for glow/core */}
            <Icosahedron args={[1, 4]} scale={1.9}>
                <MeshDistortMaterial
                    color="#00f3ff"
                    distort={0.4}
                    speed={2}
                    roughness={0.2}
                    metalness={1}
                    transparent
                    opacity={0.3}
                />
            </Icosahedron>
        </Float>
    );
}

export default function HeroScene() {
    return (
        <div className="absolute inset-0 z-0 pointer-events-none">
            <Canvas camera={{ position: [0, 0, 6] }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={2} color="#bc13fe" />
                <directionalLight position={[-10, -10, -5]} intensity={2} color="#00f3ff" />
                <AnimatedSphere />
            </Canvas>
        </div>
    );
}
