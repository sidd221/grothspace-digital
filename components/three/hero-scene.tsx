"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { QuadraticBezierLine } from "@react-three/drei";
import * as THREE from "three";

const GLOBE_RADIUS = 2.15;

const CITIES = [
  { name: "Patna", lat: 25.6, lon: 85.1 },
  { name: "Delhi", lat: 28.6, lon: 77.2 },
  { name: "Mumbai", lat: 19.1, lon: 72.9 },
  { name: "Bengaluru", lat: 12.97, lon: 77.6 },
  { name: "Kolkata", lat: 22.6, lon: 88.4 },
  { name: "Chennai", lat: 13.1, lon: 80.3 },
  { name: "Hyderabad", lat: 17.4, lon: 78.5 },
  { name: "Pune", lat: 18.5, lon: 73.9 },
];

function latLonToVector3(lat: number, lon: number, radius: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 120) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function NetworkGlobe() {
  const groupRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  const nodePositions = useMemo(
    () => CITIES.map((c) => ({ ...c, pos: latLonToVector3(c.lat, c.lon, GLOBE_RADIUS) })),
    []
  );

  const arcs = useMemo(() => {
    const pairs: { start: THREE.Vector3; end: THREE.Vector3; mid: THREE.Vector3 }[] = [];
    for (let i = 0; i < nodePositions.length; i++) {
      const next = nodePositions[(i + 1) % nodePositions.length];
      const start = nodePositions[i].pos;
      const end = next.pos;
      const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(GLOBE_RADIUS * 1.45);
      pairs.push({ start, end, mid });
    }
    return pairs;
  }, [nodePositions]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.09;

    targetRotation.current.x = state.pointer.y * 0.15;
    targetRotation.current.y += (state.pointer.x * 0.3 - targetRotation.current.y) * 0.02;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotation.current.x,
      0.04
    );
  });

  return (
    <group ref={groupRef}>
      {/* Inner glow core */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS * 0.86, 32, 32]} />
        <meshBasicMaterial color="#0b1120" transparent opacity={0.85} />
      </mesh>

      {/* Wireframe globe */}
      <mesh>
        <icosahedronGeometry args={[GLOBE_RADIUS, 3]} />
        <meshBasicMaterial color="#00f5ff" wireframe transparent opacity={0.18} />
      </mesh>

      {/* Outer rim glow */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS * 1.01, 48, 48]} />
        <meshBasicMaterial
          color="#7c3aed"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
        />
      </mesh>

      {arcs.map((arc, i) => (
        <QuadraticBezierLine
          key={i}
          start={arc.start}
          end={arc.end}
          mid={arc.mid}
          color={i % 2 === 0 ? "#00f5ff" : "#7c3aed"}
          lineWidth={1.1}
          transparent
          opacity={0.55}
        />
      ))}

      {nodePositions.map((node, i) => (
        <group key={node.name} position={node.pos}>
          <mesh>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <PulsingRing delay={i * 0.4} />
        </group>
      ))}
    </group>
  );
}

function PulsingRing({ delay }: { delay: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = ((state.clock.elapsedTime + delay) % 2.4) / 2.4;
    const scale = 0.05 + t * 1.1;
    ref.current.scale.setScalar(scale);
    const material = ref.current.material as THREE.MeshBasicMaterial;
    material.opacity = Math.max(0, 0.6 * (1 - t));
  });

  return (
    <mesh ref={ref} rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.6, 0.68, 32]} />
      <meshBasicMaterial color="#00f5ff" transparent opacity={0.4} side={THREE.DoubleSide} />
    </mesh>
  );
}

function FloatingShape({
  position,
  geometry,
  color,
  speed = 1,
}: {
  position: [number, number, number];
  geometry: "torus" | "octahedron" | "icosahedron";
  color: string;
  speed?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const offset = useMemo(() => Math.random() * 10, []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + offset;
    ref.current.position.y = position[1] + Math.sin(t) * 0.25;
    ref.current.rotation.x = t * 0.25;
    ref.current.rotation.y = t * 0.2;
  });

  return (
    <mesh ref={ref} position={position}>
      {geometry === "torus" && <torusGeometry args={[0.32, 0.1, 12, 32]} />}
      {geometry === "octahedron" && <octahedronGeometry args={[0.32, 0]} />}
      {geometry === "icosahedron" && <icosahedronGeometry args={[0.28, 0]} />}
      <meshBasicMaterial color={color} wireframe transparent opacity={0.5} />
    </mesh>
  );
}

function ParticleField({ count = 420 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 4 + Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.015;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#a1a1aa"
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

function CameraRig() {
  const { camera } = useThree();
  useFrame((state) => {
    camera.position.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.4;
    camera.position.y = Math.cos(state.clock.elapsedTime * 0.06) * 0.2;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0.3, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 3, 4]} color="#00f5ff" intensity={12} />
      <pointLight position={[-4, -3, -3]} color="#7c3aed" intensity={10} />

      <NetworkGlobe />
      <ParticleField />

      <FloatingShape position={[-3.1, 1.3, -1]} geometry="torus" color="#7c3aed" speed={0.6} />
      <FloatingShape position={[3, -1.1, -1.5]} geometry="octahedron" color="#00f5ff" speed={0.5} />
      <FloatingShape position={[2.6, 1.6, -2]} geometry="icosahedron" color="#22c55e" speed={0.7} />

      <CameraRig />
    </Canvas>
  );
}
