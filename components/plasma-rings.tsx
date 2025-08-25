"use client"

import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

export default function PlasmaRings() {
  const ringsRef = useRef<THREE.Group>(null)

  // Plasma ring positions (at triangle vertices)
  const ringPositions = useMemo(
    () => [
      [0, 0, 28], // Top vertex
      [-24.25, 0, -14], // Bottom left
      [24.25, 0, -14], // Bottom right
    ],
    [],
  )

  // Plasma glow animation
  useFrame((state) => {
    if (ringsRef.current) {
      ringsRef.current.children.forEach((ring, index) => {
        if (ring instanceof THREE.Group) {
          // Handle the group structure
          ring.children.forEach((child) => {
            if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
              const material = child.material
              // Pulsing plasma effect
              const pulse = Math.sin(state.clock.elapsedTime * 2 + index * Math.PI * 0.66) * 0.5 + 0.5
              material.emissiveIntensity = 0.3 + pulse * 0.7
            }
          })
          // Subtle rotation for the entire group
          ring.rotation.y += 0.01 * (index + 1)
        } else if (ring instanceof THREE.Mesh && ring.material instanceof THREE.MeshStandardMaterial) {
          const material = ring.material
          // Pulsing plasma effect
          const pulse = Math.sin(state.clock.elapsedTime * 2 + index * Math.PI * 0.66) * 0.5 + 0.5
          material.emissiveIntensity = 0.3 + pulse * 0.7
          // Subtle rotation
          ring.rotation.y += 0.01 * (index + 1)
        }
      })
    }
  })

  const ringGeometry = useMemo(() => {
    return new THREE.TorusGeometry(6, 1.5, 8, 32) // 12-meter diameter rings
  }, [])

  const plasmaMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#00aaff",
      metalness: 0.8,
      roughness: 0.2,
      emissive: "#0066cc",
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0.8,
    })
  }, [])

  const innerGlowMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#00ffff",
      emissive: "#00aaff",
      emissiveIntensity: 1.0,
      transparent: true,
      opacity: 0.4,
    })
  }, [])

  const housingMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#2a2a2a",
      metalness: 0.9,
      roughness: 0.3,
    })
  }, [])

  return (
    <group ref={ringsRef}>
      {ringPositions.map((position, index) => (
        <group key={index} position={position}>
          {/* Main plasma ring */}
          <mesh geometry={ringGeometry} material={plasmaMaterial} castShadow></mesh>

          {/* Inner glow ring */}
          <mesh scale={[0.7, 0.7, 0.7]}>
            <torusGeometry args={[6, 0.8, 6, 24]} />
            <primitive object={innerGlowMaterial} />
          </mesh>

          {/* Housing structure */}
          <mesh position={[0, -1, 0]}>
            <cylinderGeometry args={[7, 7, 2, 16]} />
            <primitive object={housingMaterial} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
