import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import { useRef } from 'react';

function Crystal() {
  const group = useRef(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.45;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.7) * 0.12;
  });

  return (
    <group ref={group}>
      <mesh position={[0, 0.35, 0]}>
        <octahedronGeometry args={[1.15, 0]} />
        <meshPhysicalMaterial
          color="#13c8ff"
          roughness={0.08}
          metalness={0.2}
          transmission={0.25}
          thickness={0.75}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>
      <mesh position={[0, -0.95, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.85, 0.018, 16, 120]} />
        <meshStandardMaterial color="#20ddff" emissive="#0b72ff" emissiveIntensity={1.2} />
      </mesh>
      <mesh position={[0, -1.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.22, 0.012, 16, 120]} />
        <meshStandardMaterial color="#ffffff" emissive="#12c9ff" emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[-0.8, -0.7, 0.2]}>
        <boxGeometry args={[0.35, 1.1, 0.35]} />
        <meshPhysicalMaterial color="#0758d8" roughness={0.1} metalness={0.25} clearcoat={1} />
      </mesh>
      <mesh position={[0.72, -0.58, -0.05]}>
        <boxGeometry args={[0.25, 1.35, 0.25]} />
        <meshPhysicalMaterial color="#0fd3d3" roughness={0.1} metalness={0.2} clearcoat={1} />
      </mesh>
    </group>
  );
}

export default function ThreeExperience() {
  return (
    <div className="threePanel">
      <div className="threeHeader">
        <span />
        <span />
        <span />
      </div>
      <div className="threeText">
        <small>Featured Capability</small>
        <h3>3D Interactive Web Experience</h3>
        <p>Three.js · GSAP · ScrollTrigger</p>
      </div>
      <Canvas camera={{ position: [0, 0.2, 5.2], fov: 45 }} dpr={[1, 1.75]}>
        <color attach="background" args={["#07152f"]} />
        <ambientLight intensity={1.1} />
        <pointLight position={[4, 4, 5]} intensity={4} color="#14d9ff" />
        <pointLight position={[-5, -1, 3]} intensity={3} color="#0a55ff" />
        <Float speed={2.2} rotationIntensity={0.45} floatIntensity={0.65}>
          <Crystal />
        </Float>
        <Html position={[0, -2.1, 0]} center>
          <div className="threeBadge">Premium Motion UI</div>
        </Html>
      </Canvas>
    </div>
  );
}
