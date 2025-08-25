"use client"

import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

export default function AntennaArrays() {
  const antennasRef = useRef<THREE.Group>(null)

  const antennaPositions = useMemo(
    () => [
      [0, 3, 15], // Front array
      [-15, 3, -8], // Left array
      [15, 3, -8], // Right array
      [0, 3, -12], // Rear array
    ],
    [],
  )

  // Subtle scanning animation
  useFrame((state) => {
    if (antennasRef.current) {
      antennasRef.current.children.forEach((antenna, index) => {
        antenna.rotation.y = Math.sin(state.clock.elapsedTime * 0.5 + index) * 0.3
      })
    }
  })

  const antennaMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#444444",
      metalness: 0.9,
      roughness: 0.1,
      emissive: "#001122",
      emissiveIntensity: 0.1,
    })
  }, [])

  return (
    <group ref={antennasRef}>
      {antennaPositions.map((position, index) => (
        <group key={index} position={position}>
          {/* Main antenna mast */}
          <mesh>
            <cylinderGeometry args={[0.2, 0.2, 3, 8]} />
            <primitive object={antennaMaterial} />
          </mesh>

          {/* Sensor housing */}
          <mesh position={[0, 1.8, 0]}>
            <boxGeometry args={[0.8, 0.6, 0.8]} />
            <primitive object={antennaMaterial} />
          </mesh>

          {/* Dish antenna */}
          <mesh position={[0, 2.5, 0]} rotation={[Math.PI / 4, 0, 0]}>
            <cylinderGeometry args={[0.6, 0.4, 0.2, 12]} />
            <primitive object={antennaMaterial} />
          </mesh>

          {/* Support struts */}
          {[0, 1, 2].map((strutIndex) => (
            <mesh
              key={strutIndex}
              position={[
                Math.cos((strutIndex * Math.PI * 2) / 3) * 0.4,
                0.5,
                Math.sin((strutIndex * Math.PI * 2) / 3) * 0.4,
              ]}
              rotation={[0, (strutIndex * Math.PI * 2) / 3, Math.PI / 6]}
            >
              <cylinderGeometry args={[0.05, 0.05, 1, 6]} />
              <primitive object={antennaMaterial} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}
