
"use client";

import { Canvas } from "@react-three/fiber";
import { Float, PresentationControls, ContactShadows } from "@react-three/drei";

function Jacket() {
  return (
    <group>
      {/* Jacket body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.5, 1.8, 0.55]} />
        <meshStandardMaterial color="#171717" roughness={0.35} metalness={0.15} />
      </mesh>

      {/* Left sleeve */}
      <mesh position={[-1, 0.05, 0]} rotation={[0, 0, -0.25]}>
        <boxGeometry args={[0.5, 1.65, 0.5]} />
        <meshStandardMaterial color="#242424" roughness={0.4} />
      </mesh>

      {/* Right sleeve */}
      <mesh position={[1, 0.05, 0]} rotation={[0, 0, 0.25]}>
        <boxGeometry args={[0.5, 1.65, 0.5]} />
        <meshStandardMaterial color="#242424" roughness={0.4} />
      </mesh>

      {/* Gold zipper */}
      <mesh position={[0, 0, 0.29]}>
        <boxGeometry args={[0.035, 1.65, 0.025]} />
        <meshStandardMaterial color="#d6b56d" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Collar */}
      <mesh position={[0, 0.95, 0]}>
        <boxGeometry args={[0.65, 0.25, 0.62]} />
        <meshStandardMaterial color="#303030" />
      </mesh>
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="h-[430px] w-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[4, 5, 5]} intensity={3} />
        <pointLight position={[-3, 2, 3]} color="#d6b56d" intensity={12} />

        <PresentationControls
          global
          rotation={[0, 0, 0]}
          polar={[-0.3, 0.3]}
          azimuth={[-0.6, 0.6]}
        >
          <Float speed={2} rotationIntensity={0.25} floatIntensity={0.5}>
            <Jacket />
          </Float>
        </PresentationControls>

        <ContactShadows position={[0, -1.4, 0]} opacity={0.4} scale={5} blur={2.5} />
      </Canvas>
    </div>
  );
}
