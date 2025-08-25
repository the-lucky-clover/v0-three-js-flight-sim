"use client"

import { useMemo } from "react"
import * as THREE from "three"

export default function LandingGear() {
  const gearPositions = useMemo(
    () => [
      [0, -4, 20], // Front gear
      [-17, -4, -10], // Left gear
      [17, -4, -10], // Right gear
    ],
    [],
  )

  const gearMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#333333",
      metalness: 0.8,
      roughness: 0.4,
    })
  }, [])

  return (
    <group>
      {gearPositions.map((position, index) => (
        <group key={index} position={position}>
          {/* Retraction bay */}
          <mesh position={[0, 2, 0]}>
            <boxGeometry args={[3, 1, 4]} />
            <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.3} />
          </mesh>

          {/* Landing strut */}
          <mesh>
            <cylinderGeometry args={[0.3, 0.3, 4, 8]} />
            <primitive object={gearMaterial} />
          </mesh>

          {/* Landing pad */}
          <mesh position={[0, -2.5, 0]}>
            <cylinderGeometry args={[1.5, 1.5, 0.5, 12]} />
            <primitive object={gearMaterial} />
          </mesh>

          {/* Hydraulic details */}
          <mesh position={[0.5, -1, 0]} rotation={[0, 0, Math.PI / 6]}>
            <cylinderGeometry args={[0.1, 0.1, 2, 6]} />
            <primitive object={gearMaterial} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
