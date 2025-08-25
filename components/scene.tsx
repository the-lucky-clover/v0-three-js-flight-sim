"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import Starfield from "./starfield"
import CeresEnvironment from "./ceres-environment"
import Lighting from "./lighting"
import TR3BSpacecraft from "./tr3b-spacecraft"
import type * as THREE from "three"

export default function Scene() {
  const sceneRef = useRef<THREE.Group>(null)
  const flightStateRef = useRef({
    position: { x: 0, y: 15, z: 0 },
    velocity: { x: 0, y: 0, z: 0 },
    thrust: 0,
    antiGravity: 0,
    isLanded: false,
  })

  useFrame((state) => {
    // Subtle scene movement for immersion
    if (sceneRef.current) {
      sceneRef.current.rotation.y += 0.0005
    }
  })

  return (
    <group ref={sceneRef}>
      {/* Starfield background */}
      <Starfield />

      {/* Ceres environment */}
      <CeresEnvironment />

      {/* Enhanced lighting for space environment */}
      <Lighting />

      {/* TR-3B Spacecraft */}
      <TR3BSpacecraft onFlightStateUpdate={(state) => (flightStateRef.current = state)} />
    </group>
  )
}
