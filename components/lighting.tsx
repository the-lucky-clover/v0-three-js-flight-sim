"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import type * as THREE from "three"

export default function Lighting() {
  const directionalLightRef = useRef<THREE.DirectionalLight>(null)

  useFrame((state) => {
    // Animate directional light for dynamic shadows
    if (directionalLightRef.current) {
      directionalLightRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.1) * 100
      directionalLightRef.current.position.z = Math.cos(state.clock.elapsedTime * 0.1) * 100
    }
  })

  return (
    <>
      {/* Ambient Light - Low intensity for space environment */}
      <ambientLight intensity={0.2} color="#404040" />

      {/* Directional Light - Simulates distant sun */}
      <directionalLight
        ref={directionalLightRef}
        position={[100, 100, 50]}
        intensity={1.5}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={500}
        shadow-camera-left={-100}
        shadow-camera-right={100}
        shadow-camera-top={100}
        shadow-camera-bottom={-100}
      />

      {/* Point Light - Atmospheric glow */}
      <pointLight position={[0, 50, 0]} intensity={0.5} color="#0099ff" distance={200} decay={2} />

      {/* Hemisphere Light - Sky/Ground ambient */}
      <hemisphereLight skyColor="#87ceeb" groundColor="#362d1d" intensity={0.3} />
    </>
  )
}
