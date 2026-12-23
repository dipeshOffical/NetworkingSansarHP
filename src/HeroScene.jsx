import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { BufferGeometry, Float32BufferAttribute } from "three";

function OrbitalConstellation({ pointer }) {
  const groupRef = useRef(null);
  const ringOneRef = useRef(null);
  const ringTwoRef = useRef(null);
  const coreRef = useRef(null);

  const { cyanStars, amberStars } = useMemo(() => {
    const cyan = [];
    const amber = [];
    for (let i = 0; i < 68; i += 1) {
      const angle = i * 2.399963;
      const radius = 2.4 + (i % 7) * 0.58;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle * 1.35) * (1.55 + (i % 4) * 0.32);
      const z = -1.6 + Math.sin(angle * 0.8) * 1.4;
      if (i % 5 === 0) {
        amber.push(x, y, z);
      } else {
        cyan.push(x, y, z);
      }
    }
    return {
      cyanStars: new BufferGeometry().setAttribute(
        "position",
        new Float32BufferAttribute(cyan, 3),
      ),
      amberStars: new BufferGeometry().setAttribute(
        "position",
        new Float32BufferAttribute(amber, 3),
      ),
    };
  }, []);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    if (groupRef.current) {
      const targetRotY = pointer.current.x * 0.16 + Math.sin(t * 0.14) * 0.08;
      const targetRotX = -pointer.current.y * 0.12 + Math.cos(t * 0.11) * 0.04;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * Math.min(1, delta * 3);
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * Math.min(1, delta * 3);
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.09;
      ringOneRef.current.rotation.x = 1.05 + Math.sin(t * 0.25) * 0.08;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= delta * 0.065;
      ringTwoRef.current.rotation.y = 0.55 + Math.cos(t * 0.2) * 0.1;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.16;
      coreRef.current.rotation.x += delta * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.25, -0.8]}>
      {/* Subtle faceted geodesic core behind hero */}
      <mesh ref={coreRef} position={[0, 0.15, -1.3]}>
        <icosahedronGeometry args={[1.65, 1]} />
        <meshBasicMaterial
          color="#38bdf8"
          wireframe
          transparent
          opacity={0.11}
          depthWrite={false}
        />
      </mesh>

      {/* Primary brand azure/cyan orbital torus */}
      <mesh ref={ringOneRef} position={[0, 0.05, -0.9]}>
        <torusGeometry args={[2.75, 0.012, 10, 96]} />
        <meshBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.32}
          depthWrite={false}
        />
      </mesh>

      {/* Secondary warm orange-amber tadka orbital ring */}
      <mesh ref={ringTwoRef} position={[0, 0.1, -1.0]}>
        <torusGeometry args={[3.35, 0.01, 8, 96]} />
        <meshBasicMaterial
          color="#ff7a2f"
          transparent
          opacity={0.28}
          depthWrite={false}
        />
      </mesh>

      {/* Crisp white-cyan star particles */}
      <points geometry={cyanStars}>
        <pointsMaterial
          color="#e0f2fe"
          size={0.044}
          transparent
          opacity={0.68}
          depthWrite={false}
          sizeAttenuation
        />
      </points>

      {/* Warm orange-gold accent particles */}
      <points geometry={amberStars}>
        <pointsMaterial
          color="#ff9f43"
          size={0.06}
          transparent
          opacity={0.82}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export default function HeroScene({ pointer }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  if (reducedMotion) return null;

  return (
    <Canvas
      className="hero__canvas"
      camera={{ position: [0, 0, 5.4], fov: 44 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    >
      <OrbitalConstellation pointer={pointer} />
    </Canvas>
  );
}
