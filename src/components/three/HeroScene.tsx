import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, useTexture } from "@react-three/drei";
import * as THREE from "three";

function Medallion() {
  const logo = useTexture("/img/logo.png");
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.35;
    }
  });

  return (
    <group ref={group}>
      {/* Logo menghadap depan & belakang */}
      <mesh position={[0, 0, 0.06]}>
        <circleGeometry args={[1.25, 64]} />
        <meshBasicMaterial map={logo} transparent toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.06]} rotation={[0, Math.PI, 0]}>
        <circleGeometry args={[1.25, 64]} />
        <meshBasicMaterial map={logo} transparent toneMapped={false} />
      </mesh>

      {/* Cincin emas & hijau */}
      <mesh>
        <torusGeometry args={[1.42, 0.07, 16, 96]} />
        <meshStandardMaterial color="#d4a13d" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh>
        <torusGeometry args={[1.66, 0.025, 12, 96]} />
        <meshStandardMaterial color="#0e9f4a" metalness={0.4} roughness={0.4} />
      </mesh>
    </group>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} />
      <pointLight position={[-4, -2, 3]} intensity={20} color="#0e9f4a" />
      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={1.2}>
        <Medallion />
      </Float>
      <Sparkles
        count={40}
        scale={[6, 4, 4]}
        size={2.5}
        speed={0.4}
        color="#d4a13d"
        opacity={0.6}
      />
    </>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      aria-label="Ilustrasi 3D logo Nuruzzaman"
    >
      <Suspense fallback={null}>
        <SceneContent />
      </Suspense>
    </Canvas>
  );
}
