"use client"

import { useMemo } from "react"
import * as THREE from "three"

export default function CockpitDome() {
  const domeGeometry = useMemo(() => {
    return new THREE.SphereGeometry(4, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.5)
  }, [])

  const canopyMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#87ceeb",
      metalness: 0.1,
      roughness: 0.05,
      transparent: true,
      opacity: 0.3,
      envMapIntensity: 1.0,
    })
  }, [])

  const baseMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#1a1a1a",
      metalness: 0.9,
      roughness: 0.2,
    })
  }, [])

  return (
    <group position={[0, 3, 0]}>
      {/* Cockpit base */}
      <mesh position={[0, -1, 0]}>
        <cylinderGeometry args={[5, 6, 2, 16]} />
        <primitive object={baseMaterial} />
      </mesh>

      {/* Transparent canopy */}
      <mesh geometry={domeGeometry} material={canopyMaterial} position={[0, 1, 0]}></mesh>

      {/* Cockpit frame */}
      <mesh position={[0, 0.5, 0]}>
        <torusGeometry args={[4, 0.2, 8, 16]} />
        <primitive object={baseMaterial} />
      </mesh>
    </group>
  )
}
