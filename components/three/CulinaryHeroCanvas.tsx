"use client"

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import {
    AdaptiveDpr,
    ContactShadows,
    Environment,
    Lightformer,
    PerformanceMonitor,
} from '@react-three/drei';

interface CulinaryCanvasProps {
    lite: boolean;
    active: boolean;
    pointerRef: React.MutableRefObject<{ x: number; y: number }>;
    scrollProgressRef: React.MutableRefObject<number>;
    hoveredRef: React.MutableRefObject<boolean>;
    onLowFps: () => void;
    onContextLost: () => void;
}

/**
 * Monitors sustained FPS over ~2s after initial shader warmup.
 * Triggers static poster fallback only if average FPS stays below 22fps.
 */
function FpsGuard({ active, onLowFps }: { active: boolean; onLowFps: () => void }) {
    const frames = useRef(0);
    const elapsed = useRef(0);
    const warmup = useRef(0);
    const triggered = useRef(false);

    useFrame((_, delta) => {
        if (!active || triggered.current) return;
        const dt = Math.min(delta, 0.25);
        warmup.current += dt;
        if (warmup.current < 1.5) return;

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
 * Cheap instanced soft steam sprites rising from the revealed dish.
 */
function SteamSprites({
    lite,
    revealRef,
}: {
    lite: boolean;
    revealRef: React.MutableRefObject<number>;
}) {
    const count = lite ? 8 : 14;
    const meshRef = useRef<THREE.InstancedMesh>(null);
    const dummy = useMemo(() => new THREE.Object3D(), []);

    const seeds = useMemo(
        () =>
            Array.from({ length: count }, (_, i) => ({
                phase: (i / count) * Math.PI * 2,
                radius: 0.08 + (i % 4) * 0.055,
                speed: 0.34 + (i % 3) * 0.08,
                scale: 0.16 + (i % 3) * 0.06,
                offset: i / count,
            })),
        [count]
    );

    const steamTexture = useMemo(() => {
        if (typeof document === 'undefined') return null;
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');
        if (ctx) {
            const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
            grad.addColorStop(0, 'rgba(255, 252, 245, 0.55)');
            grad.addColorStop(0.5, 'rgba(251, 247, 239, 0.18)');
            grad.addColorStop(1, 'rgba(251, 247, 239, 0)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, 64, 64);
        }
        const tex = new THREE.CanvasTexture(canvas);
        tex.needsUpdate = true;
        return tex;
    }, []);

    useEffect(() => {
        return () => {
            steamTexture?.dispose();
        };
    }, [steamTexture]);

    useFrame((state) => {
        const mesh = meshRef.current;
        if (!mesh) return;
        const t = state.clock.elapsedTime;
        const reveal = revealRef.current;

        for (let i = 0; i < count; i++) {
            const s = seeds[i];
            const cycle = (t * s.speed + s.offset) % 1;
            const fade = Math.sin(cycle * Math.PI) * reveal;
            const angle = s.phase + cycle * 1.4;
            const y = 0.12 + cycle * 0.78;
            const x = Math.cos(angle) * s.radius * (0.6 + cycle);
            const z = Math.sin(angle) * s.radius * (0.6 + cycle);
            const sc = s.scale * (0.7 + cycle * 0.9) * Math.max(0.001, fade);

            dummy.position.set(x, y, z);
            dummy.quaternion.copy(state.camera.quaternion);
            dummy.scale.set(sc, sc, sc);
            dummy.updateMatrix();
            mesh.setMatrixAt(i, dummy.matrix);
        }
        mesh.instanceMatrix.needsUpdate = true;
    });

    if (!steamTexture) return null;

    return (
        <instancedMesh ref={meshRef} args={[undefined, undefined, count]} frustumCulled={false}>
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial
                map={steamTexture}
                transparent
                opacity={0.28}
                depthWrite={false}
            />
        </instancedMesh>
    );
}

/**
 * Smooth procedural culinary centerpiece:
 * - Warm ivory porcelain plate (Spline + LatheGeometry, 96 radial segments)
 * - Brushed champagne-gold inner rim & hovering seamless cloche (112 radial segments)
 * - Glossy plated dish underneath (seared medallion, herb/saffron pearls, drizzle curve, sage leaf)
 * - 2.2s intro reveal sequence + damped pointer/scroll/hover motion
 */
function GourmetPlateAssembly({
    lite,
    pointerRef,
    scrollProgressRef,
    hoveredRef,
}: {
    lite: boolean;
    pointerRef: React.MutableRefObject<{ x: number; y: number }>;
    scrollProgressRef: React.MutableRefObject<number>;
    hoveredRef: React.MutableRefObject<boolean>;
}) {
    const rootRef = useRef<THREE.Group>(null);
    const floatRef = useRef<THREE.Group>(null);
    const clocheRef = useRef<THREE.Group>(null);
    const dishRef = useRef<THREE.Group>(null);

    const introElapsed = useRef(0);
    const smoothedScroll = useRef(0);
    const smoothedHover = useRef(0);
    const revealAmount = useRef(0);

    const radialSegs = lite ? 64 : 112;

    const geometries = useMemo(() => {
        // 1. Seamless porcelain plate profile via SplineCurve (56 points)
        const plateSpline = new THREE.SplineCurve([
            new THREE.Vector2(0.0, -0.1),
            new THREE.Vector2(0.55, -0.1),
            new THREE.Vector2(0.68, -0.14),
            new THREE.Vector2(0.75, -0.13),
            new THREE.Vector2(0.82, -0.05),
            new THREE.Vector2(1.18, 0.05),
            new THREE.Vector2(1.31, 0.11),
            new THREE.Vector2(1.32, 0.135),
            new THREE.Vector2(1.26, 0.13),
            new THREE.Vector2(0.84, 0.015),
            new THREE.Vector2(0.62, -0.025),
            new THREE.Vector2(0.0, -0.025),
        ]);
        const plateGeo = new THREE.LatheGeometry(plateSpline.getPoints(56), radialSegs, 0, Math.PI * 2);
        plateGeo.computeVertexNormals();

        // 2. Thin champagne-gold hairline rim
        const plateRimGeo = new THREE.TorusGeometry(0.84, 0.011, 20, radialSegs);

        // 3. Seamless champagne-gold cloche dome (SplineCurve 64 points x 112 radial segments)
        const clocheSpline = new THREE.SplineCurve([
            new THREE.Vector2(0.86, 0.02),
            new THREE.Vector2(0.84, 0.12),
            new THREE.Vector2(0.79, 0.34),
            new THREE.Vector2(0.68, 0.56),
            new THREE.Vector2(0.5, 0.74),
            new THREE.Vector2(0.28, 0.85),
            new THREE.Vector2(0.11, 0.89),
            new THREE.Vector2(0.0, 0.9),
        ]);
        const clocheGeo = new THREE.LatheGeometry(clocheSpline.getPoints(64), radialSegs, 0, Math.PI * 2);
        clocheGeo.computeVertexNormals();

        // 4. Separate beveled cloche rim collar
        const clocheRimGeo = new THREE.TorusGeometry(0.86, 0.022, 24, radialSegs);

        // 5. Separate smooth turned finial knob (SplineCurve 36 points)
        const knobSpline = new THREE.SplineCurve([
            new THREE.Vector2(0.0, 0.0),
            new THREE.Vector2(0.075, 0.0),
            new THREE.Vector2(0.085, 0.022),
            new THREE.Vector2(0.04, 0.045),
            new THREE.Vector2(0.072, 0.085),
            new THREE.Vector2(0.08, 0.125),
            new THREE.Vector2(0.055, 0.16),
            new THREE.Vector2(0.0, 0.172),
        ]);
        const knobGeo = new THREE.LatheGeometry(knobSpline.getPoints(36), 64, 0, Math.PI * 2);
        knobGeo.computeVertexNormals();

        // 6. Curved saffron drizzle ribbon
        const drizzleCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.46, 0.005, 0.22),
            new THREE.Vector3(-0.18, 0.018, 0.45),
            new THREE.Vector3(0.22, 0.02, 0.4),
            new THREE.Vector3(0.48, 0.015, 0.08),
            new THREE.Vector3(0.36, 0.006, -0.3),
        ]);
        const drizzleGeo = new THREE.TubeGeometry(drizzleCurve, 42, 0.02, 12, false);

        // 7. Botanical sage leaf (beveled extrude)
        const leafShape = new THREE.Shape();
        leafShape.moveTo(0, 0);
        leafShape.quadraticCurveTo(0.1, 0.14, 0, 0.34);
        leafShape.quadraticCurveTo(-0.1, 0.14, 0, 0);
        const sageLeafGeo = new THREE.ExtrudeGeometry(leafShape, {
            depth: 0.01,
            bevelEnabled: true,
            bevelThickness: 0.006,
            bevelSize: 0.006,
            bevelSegments: 3,
        });

        return {
            plateGeo,
            plateRimGeo,
            clocheGeo,
            clocheRimGeo,
            knobGeo,
            drizzleGeo,
            sageLeafGeo,
        };
    }, [radialSegs]);

    const materials = useMemo(() => {
        const champagneGold = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color('#E8C27A'),
            metalness: 1.0,
            roughness: 0.21,
            clearcoat: 0.55,
            clearcoatRoughness: 0.14,
            envMapIntensity: 1.45,
        });

        const ivoryPorcelain = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color('#FBF7EF'),
            metalness: 0.04,
            roughness: 0.18,
            clearcoat: 0.72,
            clearcoatRoughness: 0.12,
            envMapIntensity: 1.05,
        });

        const medallionMat = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color('#6F3E22'),
            metalness: 0.06,
            roughness: 0.38,
            clearcoat: 0.4,
            clearcoatRoughness: 0.25,
        });

        const glazeMat = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color('#A34922'),
            metalness: 0.05,
            roughness: 0.14,
            clearcoat: 0.9,
            clearcoatRoughness: 0.08,
        });

        const sageMat = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color('#4B6852'),
            metalness: 0.02,
            roughness: 0.45,
            clearcoat: 0.25,
        });

        const pearlCreamMat = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color('#FFF8EA'),
            metalness: 0.02,
            roughness: 0.16,
            clearcoat: 0.8,
        });

        const pearlHerbMat = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color('#6F8B74'),
            metalness: 0.04,
            roughness: 0.18,
            clearcoat: 0.85,
        });

        const drizzleMat = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color('#D9A441'),
            metalness: 0.1,
            roughness: 0.14,
            clearcoat: 0.92,
        });

        return {
            champagneGold,
            ivoryPorcelain,
            medallionMat,
            glazeMat,
            sageMat,
            pearlCreamMat,
            pearlHerbMat,
            drizzleMat,
        };
    }, []);

    useEffect(() => {
        return () => {
            Object.values(geometries).forEach((g) => g.dispose());
            Object.values(materials).forEach((m) => m.dispose());
        };
    }, [geometries, materials]);

    useFrame((state, delta) => {
        const dt = Math.min(delta, 0.05);
        const t = state.clock.elapsedTime;
        introElapsed.current = Math.min(3.0, introElapsed.current + dt);

        // Smooth scroll & hover inputs (frame-rate independent)
        smoothedScroll.current = THREE.MathUtils.damp(
            smoothedScroll.current,
            scrollProgressRef.current,
            4.5,
            dt
        );
        smoothedHover.current = THREE.MathUtils.damp(
            smoothedHover.current,
            hoveredRef.current ? 1 : 0,
            6.0,
            dt
        );

        // 2.2s Intro Sequence: closed -> anticipation dip -> spring overshoot lift + tilt back
        const it = introElapsed.current;
        let introLift = 0.0;
        let introTilt = 0.0;
        let reveal = 0.0;

        if (it < 0.32) {
            // Anticipation: slight settle/dip before lift
            const p = it / 0.32;
            introLift = -0.025 * Math.sin(p * Math.PI);
            introTilt = 0.02 * Math.sin(p * Math.PI);
            reveal = 0;
        } else if (it < 2.2) {
            // Springy lift with slight overshoot (damped sine envelope)
            const p = (it - 0.32) / 1.88;
            const spring = 1 - Math.exp(-5.2 * p) * Math.cos(p * Math.PI * 2.1);
            introLift = spring * 0.78;
            introTilt = -spring * 0.24;
            reveal = THREE.MathUtils.clamp((p - 0.15) / 0.6, 0, 1);
        } else {
            introLift = 0.78;
            introTilt = -0.24;
            reveal = 1;
        }
        revealAmount.current = reveal;

        if (rootRef.current) {
            const targetRotY =
                pointerRef.current.x * 0.28 +
                smoothedScroll.current * Math.PI * 0.65 +
                t * 0.11;
            const targetRotX =
                0.38 +
                pointerRef.current.y * -0.14 -
                smoothedScroll.current * 0.08;

            rootRef.current.rotation.y = THREE.MathUtils.damp(
                rootRef.current.rotation.y,
                targetRotY,
                5.0,
                dt
            );
            rootRef.current.rotation.x = THREE.MathUtils.damp(
                rootRef.current.rotation.x,
                targetRotX,
                5.0,
                dt
            );
        }

        if (floatRef.current) {
            // Slow-in/slow-out idle sine float
            const floatY = Math.sin(t * 1.25) * 0.045;
            floatRef.current.position.y = THREE.MathUtils.damp(
                floatRef.current.position.y,
                floatY,
                4.0,
                dt
            );
        }

        if (clocheRef.current) {
            const targetClocheY =
                0.02 +
                introLift +
                smoothedHover.current * 0.18 +
                smoothedScroll.current * 0.65 +
                Math.sin(t * 1.5) * 0.025 * reveal;

            const targetClocheRotX =
                introTilt - smoothedHover.current * 0.08 - smoothedScroll.current * 0.14;

            clocheRef.current.position.y = THREE.MathUtils.damp(
                clocheRef.current.position.y,
                targetClocheY,
                5.8,
                dt
            );
            clocheRef.current.rotation.x = THREE.MathUtils.damp(
                clocheRef.current.rotation.x,
                targetClocheRotX,
                5.2,
                dt
            );
            clocheRef.current.position.z = THREE.MathUtils.damp(
                clocheRef.current.position.z,
                (introTilt - smoothedHover.current * 0.08) * 0.45,
                5.2,
                dt
            );
        }

        if (dishRef.current) {
            const dishScale = 0.94 + reveal * 0.06;
            dishRef.current.scale.setScalar(
                THREE.MathUtils.damp(dishRef.current.scale.x, dishScale, 6.0, dt)
            );
        }
    });

    const baseScale = lite ? 0.76 : 0.84;

    return (
        <group ref={floatRef}>
            <group ref={rootRef} scale={baseScale} position={[0, -0.22, 0]}>
                {/* Porcelain Tasting Plate */}
                <mesh
                    geometry={geometries.plateGeo}
                    material={materials.ivoryPorcelain}
                    castShadow={!lite}
                    receiveShadow={!lite}
                />

                {/* Gold Hairline Inner Rim */}
                <mesh
                    geometry={geometries.plateRimGeo}
                    material={materials.champagneGold}
                    rotation={[Math.PI / 2, 0, 0]}
                    position={[0, 0.02, 0]}
                />

                {/* Glossy Plated Dish Underneath */}
                <group ref={dishRef} position={[0, 0.03, 0]}>
                    {/* Seared Medallion */}
                    <mesh material={materials.medallionMat} position={[0, 0.08, 0]}>
                        <cylinderGeometry args={[0.31, 0.34, 0.15, 48]} />
                    </mesh>
                    {/* Glossy Reduction Cap */}
                    <mesh material={materials.glazeMat} position={[0, 0.158, 0]}>
                        <cylinderGeometry args={[0.285, 0.3, 0.024, 48]} />
                    </mesh>
                    {/* Cream Quenelle */}
                    <mesh
                        material={materials.pearlCreamMat}
                        position={[0.06, 0.21, -0.02]}
                        scale={[1.2, 0.82, 0.9]}
                        rotation={[0.15, 0.45, 0.1]}
                    >
                        <sphereGeometry args={[0.09, 28, 24]} />
                    </mesh>

                    {/* Glossy Herb & Cream Pearls */}
                    {[
                        { pos: [-0.34, 0.035, 0.12] as const, r: 0.042, mat: materials.pearlHerbMat },
                        { pos: [-0.26, 0.03, 0.28] as const, r: 0.03, mat: materials.pearlCreamMat },
                        { pos: [0.32, 0.036, 0.22] as const, r: 0.04, mat: materials.pearlHerbMat },
                        { pos: [0.24, 0.028, -0.3] as const, r: 0.032, mat: materials.pearlCreamMat },
                        { pos: [-0.14, 0.028, -0.34] as const, r: 0.026, mat: materials.pearlHerbMat },
                    ].map((p, i) => (
                        <mesh key={i} material={p.mat} position={p.pos}>
                            <sphereGeometry args={[p.r, 24, 20]} />
                        </mesh>
                    ))}

                    {/* Saffron Drizzle Curve */}
                    <mesh geometry={geometries.drizzleGeo} material={materials.drizzleMat} />

                    {/* Sage Leaves */}
                    <mesh
                        geometry={geometries.sageLeafGeo}
                        material={materials.sageMat}
                        position={[-0.18, 0.19, 0.12]}
                        rotation={[-0.85, 0.5, 0.45]}
                    />
                    <mesh
                        geometry={geometries.sageLeafGeo}
                        material={materials.sageMat}
                        position={[0.18, 0.17, -0.12]}
                        rotation={[-1.0, -0.75, -0.4]}
                        scale={0.8}
                    />

                    {/* Soft Rising Steam Sprites */}
                    <SteamSprites lite={lite} revealRef={revealAmount} />
                </group>

                {/* Seamless Champagne-Gold Cloche + Rim + Turned Finial Knob */}
                <group ref={clocheRef} position={[0, 0.02, 0]}>
                    <mesh
                        geometry={geometries.clocheGeo}
                        material={materials.champagneGold}
                        castShadow={!lite}
                    />
                    <mesh
                        geometry={geometries.clocheRimGeo}
                        material={materials.champagneGold}
                        rotation={[Math.PI / 2, 0, 0]}
                        position={[0, 0.02, 0]}
                    />
                    <mesh
                        geometry={geometries.knobGeo}
                        material={materials.champagneGold}
                        position={[0, 0.895, 0]}
                    />
                </group>
            </group>
        </group>
    );
}

export default function CulinaryHeroCanvas({
    lite,
    active,
    pointerRef,
    scrollProgressRef,
    hoveredRef,
    onLowFps,
    onContextLost,
}: CulinaryCanvasProps) {
    return (
        <Canvas
            frameloop={active ? 'always' : 'demand'}
            dpr={lite ? [1, 1.5] : [1, 2]}
            shadows={!lite}
            camera={{ position: [0, 1.55, 5.35], fov: 34 }}
            gl={{
                antialias: true,
                alpha: true,
                powerPreference: lite ? 'low-power' : 'high-performance',
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.08,
            }}
            onCreated={({ gl }) => {
                gl.setClearColor(0x000000, 0);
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
            <PerformanceMonitor onDecline={onLowFps} />
            <AdaptiveDpr pixelated />
            <FpsGuard active={active} onLowFps={onLowFps} />

            {/* Warm Key, Rim & Soft Fill Studio Lighting */}
            <hemisphereLight args={['#FFFDF8', '#E9DFCE', lite ? 0.75 : 0.6]} />
            <directionalLight
                position={[4, 6.5, 4.5]}
                intensity={lite ? 1.8 : 2.1}
                color="#FFF3DB"
                castShadow={!lite}
            />
            {!lite && (
                <>
                    {/* Warm Terracotta/Amber Rim */}
                    <directionalLight position={[-4, 3, -4]} intensity={1.35} color="#FFD7AA" />
                    {/* Soft Sage/Ivory Fill */}
                    <pointLight position={[-3, 1.5, 3]} intensity={0.85} color="#E4ECE3" />
                </>
            )}

            {/* Local Warm Studio HDR-style Environment (no remote hotlinks) */}
            <Environment resolution={lite ? 128 : 256}>
                {/* Overhead softbox */}
                <Lightformer
                    form="rect"
                    intensity={3.2}
                    color="#FFF9EE"
                    position={[0, 5, 1]}
                    rotation={[Math.PI / 2, 0, 0]}
                    scale={[8, 4, 1]}
                />
                {/* Champagne key strip */}
                <Lightformer
                    form="rect"
                    intensity={2.8}
                    color="#FFE8BE"
                    position={[4.5, 2.2, 3]}
                    scale={[3, 6, 1]}
                    target={[0, 0, 0]}
                />
                {/* Soft sage-ivory bounce */}
                <Lightformer
                    form="circle"
                    intensity={1.5}
                    color="#E4ECE3"
                    position={[-4.5, 1.8, 2]}
                    scale={[4, 4, 1]}
                    target={[0, 0, 0]}
                />
                {/* Warm terracotta back rim */}
                <Lightformer
                    form="rect"
                    intensity={2.1}
                    color="#F6CBA8"
                    position={[-2, 3.5, -4.5]}
                    scale={[5, 2.5, 1]}
                    target={[0, 0, 0]}
                />
                {/* Subtle dark contrast strip for crisp specular metal definition */}
                <Lightformer
                    form="rect"
                    intensity={0.35}
                    color="#2B241C"
                    position={[0, -2.5, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                    scale={[10, 10, 1]}
                />
            </Environment>

            <GourmetPlateAssembly
                lite={lite}
                pointerRef={pointerRef}
                scrollProgressRef={scrollProgressRef}
                hoveredRef={hoveredRef}
            />

            {/* Soft grounded shadow instead of any clipped dark ground mesh */}
            {!lite && (
                <ContactShadows
                    position={[0, -0.58, 0]}
                    opacity={0.32}
                    scale={4.2}
                    blur={2.4}
                    far={1.8}
                    color="#3A2D1E"
                />
            )}
        </Canvas>
    );
}
