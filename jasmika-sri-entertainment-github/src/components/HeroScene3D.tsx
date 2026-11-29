"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  lowPower: boolean;
}

function CinemaFilmReel({ lowPower }: SceneProps) {
  const assemblyRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const outerHaloRef = useRef<THREE.Mesh>(null);
  const keyLightRef = useRef<THREE.PointLight>(null);

  const spokeAngles = useMemo(
    () => Array.from({ length: 6 }, (_, i) => (i * Math.PI) / 3),
    []
  );

  const sprocketDots = useMemo(
    () => Array.from({ length: 18 }, (_, i) => (i * Math.PI * 2) / 18),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    if (assemblyRef.current) {
      assemblyRef.current.rotation.z -= delta * 0.24;
      assemblyRef.current.rotation.x = THREE.MathUtils.lerp(
        assemblyRef.current.rotation.x,
        0.32 + pointerY * 0.25,
        0.05
      );
      assemblyRef.current.rotation.y = THREE.MathUtils.lerp(
        assemblyRef.current.rotation.y,
        -0.38 + pointerX * 0.35,
        0.05
      );
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z += delta * 0.45;
    }

    if (outerHaloRef.current) {
      outerHaloRef.current.rotation.x = Math.sin(t * 0.4) * 0.18 + 0.65;
      outerHaloRef.current.rotation.y = Math.cos(t * 0.3) * 0.22;
    }

    if (keyLightRef.current) {
      keyLightRef.current.position.x = THREE.MathUtils.lerp(
        keyLightRef.current.position.x,
        pointerX * 4.5,
        0.08
      );
      keyLightRef.current.position.y = THREE.MathUtils.lerp(
        keyLightRef.current.position.y,
        pointerY * 3.5 + 1.5,
        0.08
      );
    }
  });

  return (
    <>
      <pointLight
        ref={keyLightRef}
        position={[2.5, 2, 4]}
        intensity={26}
        color="#3B82F6"
        distance={14}
      />
      <pointLight
        position={[-3.5, -2.5, 2.5]}
        intensity={22}
        color="#8B5CF6"
        distance={12}
      />
      <directionalLight position={[0, 4, 5]} intensity={1.8} color="#ffffff" />

      <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.38}>
        <group position={[lowPower ? 0 : 1.95, 0.05, 0]} scale={lowPower ? 0.68 : 0.86}>
          {/* Main rotating 35mm Cinema Film Reel */}
          <group ref={assemblyRef}>
            {/* Front & Back metallic flanges */}
            {[-0.26, 0.26].map((zOffset, idx) => (
              <group key={idx} position={[0, 0, zOffset]}>
                <mesh>
                  <torusGeometry args={[1.65, 0.085, 20, 72]} />
                  <meshStandardMaterial
                    color="#171B3A"
                    metalness={0.88}
                    roughness={0.22}
                  />
                </mesh>

                <mesh>
                  <torusGeometry args={[0.92, 0.045, 16, 64]} />
                  <meshStandardMaterial
                    color="#3B82F6"
                    emissive="#3B82F6"
                    emissiveIntensity={0.45}
                    metalness={0.75}
                    roughness={0.25}
                  />
                </mesh>

                {/* Radial spokes */}
                {spokeAngles.map((angle, sIdx) => (
                  <mesh
                    key={sIdx}
                    position={[Math.cos(angle) * 0.96, Math.sin(angle) * 0.96, 0]}
                    rotation={[0, 0, angle]}
                  >
                    <boxGeometry args={[1.35, 0.075, 0.035]} />
                    <meshStandardMaterial
                      color="#1e244d"
                      metalness={0.85}
                      roughness={0.25}
                    />
                  </mesh>
                ))}

                {/* Film perforations along outer rim */}
                {sprocketDots.map((angle, dIdx) => (
                  <mesh
                    key={dIdx}
                    position={[Math.cos(angle) * 1.36, Math.sin(angle) * 1.36, 0]}
                  >
                    <cylinderGeometry args={[0.045, 0.045, 0.03, 12]} />
                    <meshStandardMaterial
                      color="#8B5CF6"
                      emissive="#8B5CF6"
                      emissiveIntensity={0.7}
                    />
                  </mesh>
                ))}
              </group>
            ))}

            {/* Film spool core cylinder */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.52, 0.52, 0.56, 36]} />
              <meshStandardMaterial
                color="#08090D"
                metalness={0.92}
                roughness={0.18}
              />
            </mesh>

            {/* Glowing central optical lens */}
            <mesh ref={innerRingRef}>
              <torusGeometry args={[0.42, 0.035, 16, 48]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive="#8B5CF6"
                emissiveIntensity={1.2}
              />
            </mesh>

            <mesh>
              <octahedronGeometry args={[0.26, 0]} />
              <meshPhysicalMaterial
                color="#93C5FD"
                transmission={0.65}
                opacity={0.9}
                transparent
                roughness={0.1}
                metalness={0.1}
                ior={1.55}
              />
            </mesh>
          </group>

          {/* Outer Orbital Light Ring */}
          <mesh ref={outerHaloRef}>
            <torusGeometry args={[2.28, 0.014, 12, 96]} />
            <meshStandardMaterial
              color="#8B5CF6"
              emissive="#3B82F6"
              emissiveIntensity={1.4}
              transparent
              opacity={0.7}
            />
          </mesh>
        </group>
      </Float>
    </>
  );
}

function FloatingPrisms({ lowPower }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const items = useMemo(
    () =>
      [
        { pos: [-3.2, 1.4, -1.6], scale: 0.34, color: "#3B82F6" },
        { pos: [-2.4, -1.6, -1.1], scale: 0.24, color: "#8B5CF6" },
        { pos: [3.4, -1.5, -1.4], scale: 0.28, color: "#3B82F6" },
        { pos: [2.8, 1.8, -2.1], scale: 0.22, color: "#8B5CF6" },
      ].slice(0, lowPower ? 2 : 4),
    [lowPower]
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.18) * 0.12;
  });

  return (
    <group ref={groupRef}>
      {items.map((item, idx) => (
        <Float
          key={idx}
          speed={1.2 + idx * 0.3}
          rotationIntensity={0.8}
          floatIntensity={0.7}
          position={item.pos as [number, number, number]}
        >
          <mesh scale={item.scale}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color={item.color}
              emissive={item.color}
              emissiveIntensity={0.55}
              wireframe
              transparent
              opacity={0.45}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function AmbientParticles({ lowPower }: SceneProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = lowPower ? 70 : 180;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution for consistent renders
      const seed = (i + 1) * 9301 + 49297;
      const r1 = ((seed * 13) % 1000) / 1000;
      const r2 = ((seed * 29) % 1000) / 1000;
      const r3 = ((seed * 47) % 1000) / 1000;
      arr[i * 3] = (r1 - 0.5) * 14;
      arr[i * 3 + 1] = (r2 - 0.5) * 9;
      arr[i * 3 + 2] = (r3 - 0.5) * 8 - 2;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.025;
    pointsRef.current.position.x = THREE.MathUtils.lerp(
      pointsRef.current.position.x,
      state.pointer.x * 0.35,
      0.04
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#93C5FD"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export default function HeroScene3D({ lowPower }: SceneProps) {
  return (
    <Canvas
      dpr={lowPower ? [1, 1.25] : [1, 2]}
      camera={{ position: [0, 0, 6.2], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.45} color="#171B3A" />
      <Environment preset="night" />
      <CinemaFilmReel lowPower={lowPower} />
      <FloatingPrisms lowPower={lowPower} />
      <AmbientParticles lowPower={lowPower} />
    </Canvas>
  );
}
