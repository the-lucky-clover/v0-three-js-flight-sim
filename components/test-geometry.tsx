"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import type * as THREE from "three"

export default function TestGeometry() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle rotation for visual feedback
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      meshRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.3) * 0.1
    }
  })

  return (
    <group>
      {/* BRIGHT ORANGE TEST CUBE */}
      <mesh position={[0, 20, 0]}>
        <boxGeometry args={[15, 15, 15]} />
        <meshBasicMaterial color="#ff8800" />
      </mesh>

      {/* Original placeholder triangular shape */}
      <mesh ref={meshRef} position={[0, 0, 0]} castShadow receiveShadow>
        <coneGeometry args={[20, 5, 3]} />
        <meshStandardMaterial
          color="#2a2a2a"
          metalness={0.8}
          roughness={0.2}
          emissive="#001122"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Ground plane for reference */}
      <mesh position={[0, -50, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[1000, 1000]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.1} roughness={0.9} transparent opacity={0.3} />
      </mesh>

      {/* Reference grid */}
      <gridHelper args={[200, 20, "#333333", "#222222"]} position={[0, -49.9, 0]} />
    </group>
  )
}
