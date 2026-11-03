import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function ChocobiBox() {
  const boxRef = useRef();
  const [hovered, setHover] = useState(false);

  // Animasi rotasi otomatis
  useFrame((state, delta) => {
    if (boxRef.current) {
      boxRef.current.rotation.x += delta * 0.5;
      boxRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <mesh
      ref={boxRef}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
      scale={hovered ? 1.2 : 1}
    >
      <boxGeometry args={[2, 3, 2]} />
      {/* Warna hijau khas kotak Chocobi */}
      <meshStandardMaterial color={hovered ? "#E63946" : "#A8DADC"} />
    </mesh>
  );
}

export default function Chocobi3D() {
  return (
    <div style={{ height: "300px", width: "100%" }}>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <ChocobiBox />
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}
