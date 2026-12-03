"use client"

import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer } from '@react-three/drei';

interface CulinaryCanvasProps {
    lite: boolean;
    pointer: { x: number; y: number };
    scrollProgress: number;
    hovered: boolean;
    onLowFps: () => void;
    onContextLost: () => void;
}

/**
 * Monitors rendered FPS over a ~2-second sliding window.
 * If average FPS drops below 22fps over ~2s, triggers fallback to the static poster.
 */
function FpsGuard({ onLowFps }: { onLowFps: () => void }) {
    const frames = useRef(0);
    const elapsed = useRef(0);
    const warmup = useRef(0);
    const triggered = useRef(false);

    useFrame((_, delta) => {
        if (triggered.current) return;
        const dt = Math.min(delta, 0.25);
        warmup.current += dt;
        // Skip first 1.2s of initial shader compilation warmup
        if (warmup.current < 1.2) return;

        frames.current += 1;
        elapsed.current += dt;

        if (elapsed.current >= 2.0) {
            const fps = frames.current / elapsed.current;
            if (fps < 22) {
                triggered.current = true;
                onLowFps();
            } else {
                frames.current = 0;
                elapsed.current = 0;
            }
        }
    });

    return null;
}

/**
 * Procedural fine-dining centerpiece:
 * - Sculpted matte-obsidian tasting plate (LatheGeometry) with brushed gold rim
 * - Hovering brushed-gold cloche dome that lifts as you hover or scroll
 * - Seared gourmet medallion, curved saffron reduction ribbon (TubeGeometry),
 *   and extruded botanical sage leaves
 */
function GourmetPlateAssembly({
    lite,
    pointer,
    scrollProgress,
    hovered,
}: {
    lite: boolean;
    pointer: { x: number; y: number };
    scrollProgress: number;
    hovered: boolean;
}) {
    const groupRef = useRef<THREE.Group>(null);
    const clocheRef = useRef<THREE.Group>(null);
    const garnishRef = useRef<THREE.Group>(null);

    const segments = lite ? 36 : 64;

    const { plateGeo, goldRimGeo, clocheGeo, sauceGeo, sageLeafGeo } = useMemo(() => {
        // 1. Ceramic tasting plate profile (foot ring -> recessed well -> wide angled rim)
        const platePts = [
            new THREE.Vector2(0.0, -0.14),
            new THREE.Vector2(0.95, -0.14),
            new THREE.Vector2(1.02, -0.22),
            new THREE.Vector2(1.12, -0.22),
            new THREE.Vector2(1.18, -0.1),
            new THREE.Vector2(1.82, 0.08),
            new THREE.Vector2(1.94, 0.14),
            new THREE.Vector2(1.92, 0.19),
            new THREE.Vector2(1.76, 0.14),
            new THREE.Vector2(1.1, 0.0),
            new THREE.Vector2(0.95, -0.05),
            new THREE.Vector2(0.0, -0.05),
        ];
        const plate = new THREE.LatheGeometry(platePts, segments);
        plate.computeVertexNormals();

        // 2. Fine gold inner rim band
        const rim = new THREE.TorusGeometry(1.14, 0.016, 12, segments);

        // 3. Sculpted hovering cloche bell dome
        const clochePts = [
            new THREE.Vector2(1.18, 0.0),
            new THREE.Vector2(1.22, 0.04),
            new THREE.Vector2(1.14, 0.12),
            new THREE.Vector2(1.05, 0.52),
            new THREE.Vector2(0.84, 0.86),
            new THREE.Vector2(0.48, 1.12),
            new THREE.Vector2(0.14, 1.22),
            new THREE.Vector2(0.0, 1.24),
        ];
        const cloche = new THREE.LatheGeometry(clochePts, segments);
        cloche.computeVertexNormals();

        // 4. Curved saffron reduction ribbon (arc around the medallion)
        const curve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.62, 0.02, 0.28),
            new THREE.Vector3(-0.25, 0.04, 0.62),
            new THREE.Vector3(0.32, 0.04, 0.54),
            new THREE.Vector3(0.68, 0.03, 0.12),
            new THREE.Vector3(0.54, 0.02, -0.35),
        ]);
        const sauce = new THREE.TubeGeometry(curve, lite ? 24 : 40, 0.038, 10, false);

        // 5. Extruded sage leaf shape
        const leafShape = new THREE.Shape();
        leafShape.moveTo(0, 0);
        leafShape.quadraticCurveTo(0.14, 0.18, 0.0, 0.44);
        leafShape.quadraticCurveTo(-0.14, 0.18, 0, 0);
        const leaf = new THREE.ExtrudeGeometry(leafShape, {
            depth: 0.014,
            bevelEnabled: true,
            bevelThickness: 0.008,
            bevelSize: 0.008,
            bevelSegments: 2,
        });

        return {
            plateGeo: plate,
            goldRimGeo: rim,
            clocheGeo: cloche,
            sauceGeo: sauce,
            sageLeafGeo: leaf,
        };
    }, [lite, segments]);

    useFrame((state, delta) => {
        const dt = Math.min(delta, 0.05);
        const t = state.clock.elapsedTime;

        if (groupRef.current) {
            // Smooth mouse parallax + continuous slow turntable
            const targetRotY = pointer.x * 0.35 + scrollProgress * Math.PI * 0.65 + t * 0.12;
            const targetRotX = 0.44 + pointer.y * -0.18 - scrollProgress * 0.12;

            groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, dt * 4.5);
            groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, dt * 4.5);
        }

        if (clocheRef.current) {
            // Cloche hovers gracefully and lifts higher on hover or scroll reveal
            const liftBase = hovered ? 0.88 : 0.48;
            const targetY = liftBase + scrollProgress * 1.15 + Math.sin(t * 1.4) * 0.05;
            clocheRef.current.position.y = THREE.MathUtils.lerp(clocheRef.current.position.y, targetY, dt * 3.8);
            clocheRef.current.rotation.z = Math.sin(t * 0.8) * 0.035;
        }

        if (garnishRef.current) {
            garnishRef.current.rotation.y = t * 0.25;
        }
    });

    return (
        <Float speed={lite ? 1.2 : 1.8} rotationIntensity={0.08} floatIntensity={0.22}>
            <group ref={groupRef} scale={lite ? 0.88 : 1.0} position={[0, -0.22, 0]}>
                {/* Matte Obsidian Ceramic Plate */}
                <mesh geometry={plateGeo} receiveShadow={!lite} castShadow={!lite}>
                    <meshStandardMaterial
                        color="#161412"
                        roughness={0.34}
                        metalness={0.18}
                    />
                </mesh>

                {/* Brushed Saffron-Gold Inner Rim */}
                <mesh geometry={goldRimGeo} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
                    <meshStandardMaterial
                        color="#E5B85B"
                        roughness={0.22}
                        metalness={0.92}
                    />
                </mesh>

                {/* Seared Gourmet Centerpiece */}
                <group position={[0, 0.12, 0]}>
                    {/* Base Medallion */}
                    <mesh castShadow={!lite}>
                        <cylinderGeometry args={[0.42, 0.46, 0.22, lite ? 24 : 40]} />
                        <meshStandardMaterial color="#4B2B1B" roughness={0.48} metalness={0.08} />
                    </mesh>
                    {/* Caramelized Glaze Cap */}
                    <mesh position={[0, 0.115, 0]}>
                        <cylinderGeometry args={[0.39, 0.41, 0.035, lite ? 24 : 40]} />
                        <meshStandardMaterial color="#8F4D1E" roughness={0.18} metalness={0.25} />
                    </mesh>
                    {/* Truffle Foam Quenelle Accent */}
                    <mesh position={[0.08, 0.19, -0.04]} rotation={[0.2, 0.4, 0.1]}>
                        <sphereGeometry args={[0.14, 18, 14]} />
                        <meshStandardMaterial color="#EFE6D5" roughness={0.55} metalness={0.04} />
                    </mesh>
                </group>

                {/* Curved Saffron Sauce Reduction */}
                <mesh geometry={sauceGeo}>
                    <meshStandardMaterial color="#D49B38" roughness={0.16} metalness={0.22} />
                </mesh>

                {/* Sage Botanicals & Floating Gold Flakes */}
                <group ref={garnishRef}>
                    <mesh
                        geometry={sageLeafGeo}
                        position={[-0.28, 0.28, 0.18]}
                        rotation={[-0.9, 0.5, 0.4]}
                    >
                        <meshStandardMaterial color="#6F8B74" roughness={0.55} metalness={0.05} />
                    </mesh>
                    <mesh
                        geometry={sageLeafGeo}
                        position={[0.26, 0.24, -0.18]}
                        rotation={[-1.05, -0.7, -0.5]}
                        scale={0.82}
                    >
                        <meshStandardMaterial color="#58745D" roughness={0.55} metalness={0.05} />
                    </mesh>

                    {/* Orbiting micro gold-leaf accents */}
                    {[0, 1, 2, 3].map((i) => {
                        const angle = (i * Math.PI) / 2 + 0.4;
                        return (
                            <mesh
                                key={i}
                                position={[Math.cos(angle) * 0.86, 0.24 + (i % 2) * 0.14, Math.sin(angle) * 0.86]}
                                rotation={[0.6 * i, 0.8 * i, 0.3]}
                            >
                                <octahedronGeometry args={[0.042, 0]} />
                                <meshStandardMaterial color="#F0CF85" roughness={0.15} metalness={0.95} />
                            </mesh>
                        );
                    })}
                </group>

                {/* Hovering Brushed-Gold Cloche Dome */}
                <group ref={clocheRef} position={[0, 0.52, 0]}>
                    <mesh geometry={clocheGeo} castShadow={!lite}>
                        <meshStandardMaterial
                            color="#D49B38"
                            roughness={0.2}
                            metalness={0.9}
                            transparent
                            opacity={0.92}
                        />
                    </mesh>
                    {/* Finial Collar & Sphere */}
                    <mesh position={[0, 1.25, 0]}>
                        <cylinderGeometry args={[0.08, 0.11, 0.06, 20]} />
                        <meshStandardMaterial color="#F0CF85" roughness={0.18} metalness={0.95} />
                    </mesh>
                    <mesh position={[0, 1.35, 0]}>
                        <sphereGeometry args={[0.1, 20, 16]} />
                        <meshStandardMaterial color="#F0CF85" roughness={0.14} metalness={0.96} />
                    </mesh>
                </group>
            </group>
        </Float>
    );
}

export default function CulinaryHeroCanvas({
    lite,
    pointer,
    scrollProgress,
    hovered,
    onLowFps,
    onContextLost,
}: CulinaryCanvasProps) {
    return (
        <Canvas
            dpr={lite ? [1, 1.5] : [1, 2]}
            shadows={!lite}
            camera={{ position: [0, 1.35, 4.4], fov: 36 }}
            gl={{
                antialias: true,
                alpha: true,
                powerPreference: lite ? 'low-power' : 'high-performance',
            }}
            onCreated={({ gl }) => {
                gl.domElement.addEventListener(
                    'webglcontextlost',
                    (e) => {
                        e.preventDefault();
                        onContextLost();
                    },
                    false
                );
            }}
            className="w-full h-full touch-pan-y"
        >
            <FpsGuard onLowFps={onLowFps} />

            {/* Warm Studio Lighting (fewer lights on lite mode) */}
            <ambientLight intensity={lite ? 0.55 : 0.4} color="#fff3dc" />
            <directionalLight
                position={[4, 6, 4]}
                intensity={lite ? 1.8 : 2.1}
                color="#FFE4B5"
                castShadow={!lite}
            />
            {!lite && (
                <>
                    <pointLight position={[-3.5, 2.5, -2.5]} intensity={1.4} color="#6F8B74" />
                    <spotLight position={[0, 5, 2]} angle={0.45} penumbra={0.8} intensity={1.8} color="#F0CF85" />
                </>
            )}

            {/* Local Procedural Studio Environment (zero external HDRI fetch) */}
            <Environment resolution={lite ? 64 : 128}>
                <Lightformer
                    form="rect"
                    intensity={2.2}
                    color="#FFE3AA"
                    position={[3, 4, 3]}
                    scale={[5, 2, 1]}
                    target={[0, 0, 0]}
                />
                <Lightformer
                    form="ring"
                    intensity={1.1}
                    color="#A4BBA7"
                    position={[-4, 2, -2]}
                    scale={[3, 3, 1]}
                    target={[0, 0, 0]}
                />
            </Environment>

            <GourmetPlateAssembly
                lite={lite}
                pointer={pointer}
                scrollProgress={scrollProgress}
                hovered={hovered}
            />
        </Canvas>
    );
}
