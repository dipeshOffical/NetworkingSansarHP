import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import {
  BufferGeometry,
  CubicBezierCurve3,
  Float32BufferAttribute,
  TubeGeometry,
  Vector3,
} from "three";

const ROUTE_DEFINITIONS = [
  {
    name: "web",
    color: "#38bdf8",
    source: [-2.15, 1.11, -0.18],
    controlStart: [-1.52, 1.13, 0.08],
    controlEnd: [-1.24, 0.7, 0.2],
    target: [-0.66, 0.36, 0.14],
  },
  {
    name: "mobile",
    color: "#22d3ee",
    source: [2.15, 1.11, -0.18],
    controlStart: [1.52, 1.13, 0.08],
    controlEnd: [1.24, 0.7, 0.2],
    target: [0.66, 0.36, 0.14],
  },
  {
    name: "ai",
    color: "#ff8a3d",
    source: [-2.15, -1.11, -0.18],
    controlStart: [-1.52, -1.13, 0.08],
    controlEnd: [-1.24, -0.7, 0.2],
    target: [-0.66, -0.36, 0.14],
  },
  {
    name: "cloud",
    color: "#818cf8",
    source: [2.15, -1.11, -0.18],
    controlStart: [1.52, -1.13, 0.08],
    controlEnd: [1.24, -0.7, 0.2],
    target: [0.66, -0.36, 0.14],
  },
];

function createRoutes() {
  return ROUTE_DEFINITIONS.map((definition) => {
    const curve = new CubicBezierCurve3(
      new Vector3(...definition.source),
      new Vector3(...definition.controlStart),
      new Vector3(...definition.controlEnd),
      new Vector3(...definition.target),
    );
    const geometry = new TubeGeometry(curve, 36, 0.012, 5, false);
    return { ...definition, curve, geometry };
  });
}

function createDustGeometry() {
  const positions = Array.from({ length: 34 }, (_, index) => {
    const angle = index * 2.399963;
    const radius = 1.45 + (index % 4) * 0.14;
    return [
      Math.cos(angle) * radius,
      Math.sin(angle * 1.7) * 1.12,
      Math.sin(angle) * radius * 0.55,
    ];
  }).flat();
  return new BufferGeometry().setAttribute(
    "position",
    new Float32BufferAttribute(positions, 3),
  );
}

const routes = createRoutes();
const dustGeometry = createDustGeometry();

function AmbientParticles() {
  const particles = useRef(null);

  useFrame(({ clock }, delta) => {
    if (!particles.current) return;
    particles.current.rotation.y += delta * 0.014;
    particles.current.rotation.z = Math.sin(clock.elapsedTime * 0.12) * 0.018;
  });

  return (
    <points ref={particles} geometry={dustGeometry}>
      <pointsMaterial
        color="#7599e8"
        size={0.018}
        transparent
        opacity={0.52}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function SolutionFlow() {
  const sourceNodes = useRef([]);
  const pulses = useRef([]);
  const hub = useRef(null);
  const orbitRing = useRef(null);

  useFrame(({ clock }, delta) => {
    const time = clock.elapsedTime;
    sourceNodes.current.forEach((node, index) => {
      if (!node) return;
      node.position.y =
        ROUTE_DEFINITIONS[index].source[1] +
        Math.sin(time * 0.62 + index * 1.4) * 0.045;
      node.rotation.x += delta * 0.2;
      node.rotation.y -= delta * 0.25;
    });

    pulses.current.forEach((pulse, index) => {
      if (!pulse) return;
      const progress = (time * 0.22 + index * 0.23) % 1;
      pulse.position.copy(routes[index].curve.getPoint(progress));
      pulse.scale.setScalar(0.85 + Math.sin(time * 4 + index) * 0.15);
    });

    if (hub.current) {
      hub.current.scale.setScalar(1 + Math.sin(time * 0.8) * 0.05);
      hub.current.rotation.y += delta * 0.28;
    }

    if (orbitRing.current) {
      orbitRing.current.rotation.z += delta * 0.22;
      orbitRing.current.rotation.x = 1.1 + Math.sin(time * 0.4) * 0.12;
    }
  });

  return (
    <>
      {routes.map((route) => (
        <mesh key={`${route.name}-path`} geometry={route.geometry}>
          <meshBasicMaterial
            color={route.color}
            transparent
            opacity={0.68}
            depthWrite={false}
          />
        </mesh>
      ))}
      {routes.map((route, index) => (
        <group
          key={`${route.name}-node`}
          ref={(node) => {
            sourceNodes.current[index] = node;
          }}
          position={route.source}
        >
          <mesh>
            <icosahedronGeometry args={[0.12, 0]} />
            <meshBasicMaterial
              color={route.color}
              transparent
              opacity={0.65}
              wireframe
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.048, 10, 10]} />
            <meshBasicMaterial color={route.color} />
          </mesh>
        </group>
      ))}
      {routes.map((route, index) => (
        <group
          key={`${route.name}-pulse`}
          ref={(node) => {
            pulses.current[index] = node;
          }}
        >
          <mesh>
            <sphereGeometry args={[0.075, 10, 10]} />
            <meshBasicMaterial
              color={route.color}
              transparent
              opacity={0.25}
              depthWrite={false}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.032, 10, 10]} />
            <meshBasicMaterial color="#f4fdff" />
          </mesh>
        </group>
      ))}
      <mesh ref={orbitRing}>
        <torusGeometry args={[1.08, 0.011, 8, 64]} />
        <meshBasicMaterial
          color="#ff9f43"
          transparent
          opacity={0.34}
          depthWrite={false}
        />
      </mesh>
      <group ref={hub}>
        <mesh>
          <icosahedronGeometry args={[0.38, 1]} />
          <meshBasicMaterial
            color="#38bdf8"
            wireframe
            transparent
            opacity={0.28}
            depthWrite={false}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.3, 18, 18]} />
          <meshBasicMaterial
            color="#56a8ff"
            transparent
            opacity={0.2}
            depthWrite={false}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.13, 16, 16]} />
          <meshBasicMaterial color="#d9faff" />
        </mesh>
      </group>
    </>
  );
}

export default function InnovationScene() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setReducedMotion(mediaQuery.matches);
    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  if (reducedMotion) return null;

  return (
    <Canvas
      className="feature-art__canvas"
      camera={{ position: [0, 0, 5], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    >
      <AmbientParticles />
      <SolutionFlow />
    </Canvas>
  );
}
