"use client"

import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

export default function CeresEnvironment() {
  const ceresRef = useRef<THREE.Mesh>(null)
  const anomalyRef = useRef<THREE.Group>(null)

  // Ceres rotation
  useFrame((state) => {
    if (ceresRef.current) {
      ceresRef.current.rotation.y += 0.002 // Slow rotation
    }

    if (anomalyRef.current) {
      // Pulsing bright spots
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.3 + 0.7
      anomalyRef.current.children.forEach((child) => {
        if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
          child.material.emissiveIntensity = 2 + pulse * 1.5
        }
      })
    }
  })

  const ceresGeometry = useMemo(() => {
    return new THREE.SphereGeometry(800, 64, 32)
  }, [])

  const ceresMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#8B7355",
      roughness: 0.9,
      metalness: 0.1,
    })
  }, [])

  const anomalyMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#ffffff",
      emissive: "#ffffff",
      emissiveIntensity: 3.0,
      transparent: true,
      opacity: 0.9,
    })
  }, [])

  return (
    <group position={[0, -1200, -2000]}>
      {/* Ceres dwarf planet */}
      <mesh ref={ceresRef} geometry={ceresGeometry} material={ceresMaterial} receiveShadow>
        {/* Surface craters */}
        <CraterDetails />
      </mesh>

      {/* Bright anomaly spots */}
      <group ref={anomalyRef}>
        <mesh position={[200, 300, 400]}>
          <sphereGeometry args={[15, 16, 16]} />
          <primitive object={anomalyMaterial} />
        </mesh>
        <mesh position={[-150, 250, 350]}>
          <sphereGeometry args={[8, 16, 16]} />
          <primitive object={anomalyMaterial} />
        </mesh>
      </group>
    </group>
  )
}

function CraterDetails() {
  const craterMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#5a4a3a",
      roughness: 0.95,
      metalness: 0.05,
    })
  }, [])

  const craters = useMemo(
    () => [
      { pos: [300, 200, 500], size: 50 },
      { pos: [-400, 100, 300], size: 80 },
      { pos: [100, -300, 400], size: 35 },
      { pos: [-200, -200, -400], size: 60 },
    ],
    [],
  )

  return (
    <group>
      {craters.map((crater, index) => (
        <mesh key={index} position={crater.pos}>
          <sphereGeometry args={[crater.size, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.3]} />
          <primitive object={craterMaterial} />
        </mesh>
      ))}
    </group>
  )
}
