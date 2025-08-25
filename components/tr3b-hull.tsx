"use client"

import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

export default function TR3BHull() {
  const hullRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (hullRef.current) {
      // Subtle hull breathing effect
      const pulse = Math.sin(state.clock.elapsedTime * 0.3) * 0.005 + 1
      hullRef.current.scale.setScalar(pulse)
    }
  })

  return (
    <group ref={hullRef}>
      <StealthTriangularHull />
      <MilitaryMarkings />
      <UndercarriagePlasmaLights />
      <StealthPanelDetails />
    </group>
  )
}

function StealthTriangularHull() {
  const hullGeometry = useMemo(() => {
    // Create B-2 Spirit inspired stealth triangle
    const shape = new THREE.Shape()

    // Stealth triangle with swept edges (65m span)
    const span = 32.5
    const length = 28

    // Create stealth triangle profile
    shape.moveTo(0, length) // Front tip
    shape.lineTo(-span * 0.95, -length * 0.4) // Back left (swept)
    shape.lineTo(-span * 0.7, -length * 0.5) // Inner left
    shape.lineTo(span * 0.7, -length * 0.5) // Inner right
    shape.lineTo(span * 0.95, -length * 0.4) // Back right (swept)
    shape.lineTo(0, length) // Close to front

    const extrudeSettings = {
      depth: 1.8, // Very thin stealth profile
      bevelEnabled: true,
      bevelThickness: 0.15,
      bevelSize: 0.1,
      bevelSegments: 2,
    }

    return new THREE.ExtrudeGeometry(shape, extrudeSettings)
  }, [])

  const stealthMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#1a1a1a", // Tactical dark grey
      metalness: 0.3,
      roughness: 0.8,
      envMapIntensity: 0.1,
    })
  }, [])

  return (
    <mesh
      geometry={hullGeometry}
      material={stealthMaterial}
      position={[0, 0, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
      castShadow
      receiveShadow
    />
  )
}

function MilitaryMarkings() {
  const markingMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#ffffff",
      transparent: true,
      opacity: 0.9,
    })
  }, [])

  const spaceForceStarMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#0066cc",
      emissive: "#003366",
      emissiveIntensity: 0.2,
    })
  }, [])

  return (
    <group position={[0, 1, 0]}>
      {/* "0-29" Stencil Numbers */}
      <group position={[0, 0.1, 8]}>
        {/* "0" */}
        <mesh position={[-3, 0, 0]}>
          <torusGeometry args={[1.2, 0.3, 8, 16]} />
          <primitive object={markingMaterial} />
        </mesh>

        {/* "-" */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.5, 0.3, 0.1]} />
          <primitive object={markingMaterial} />
        </mesh>

        {/* "2" */}
        <mesh position={[2, 0, 0]}>
          <boxGeometry args={[1, 0.3, 0.1]} />
          <primitive object={markingMaterial} />
        </mesh>
        <mesh position={[2.5, 0.5, 0]}>
          <boxGeometry args={[0.5, 0.3, 0.1]} />
          <primitive object={markingMaterial} />
        </mesh>
        <mesh position={[2.5, -0.5, 0]}>
          <boxGeometry args={[0.5, 0.3, 0.1]} />
          <primitive object={markingMaterial} />
        </mesh>

        {/* "9" */}
        <mesh position={[5, 0, 0]}>
          <torusGeometry args={[0.8, 0.25, 8, 16, 0, Math.PI]} />
          <primitive object={markingMaterial} />
        </mesh>
        <mesh position={[5, -0.5, 0]}>
          <boxGeometry args={[0.3, 1, 0.1]} />
          <primitive object={markingMaterial} />
        </mesh>
      </group>

      {/* US Space Force Delta Symbol */}
      <group position={[0, 0.1, -8]}>
        {/* Delta triangle */}
        <mesh>
          <coneGeometry args={[2, 3, 3]} />
          <primitive object={spaceForceStarMaterial} />
        </mesh>

        {/* Central star */}
        <mesh position={[0, 0.5, 0]}>
          <sphereGeometry args={[0.3, 5, 5]} />
          <primitive object={markingMaterial} />
        </mesh>

        {/* Orbit rings */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.5, 0.1, 8, 32]} />
          <primitive object={markingMaterial} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, Math.PI / 4]}>
          <torusGeometry args={[1.2, 0.08, 8, 32]} />
          <primitive object={markingMaterial} />
        </mesh>
      </group>

      {/* Wing tip markings */}
      <mesh position={[-25, 0.1, 5]}>
        <boxGeometry args={[2, 0.1, 0.5]} />
        <primitive object={markingMaterial} />
      </mesh>
      <mesh position={[25, 0.1, 5]}>
        <boxGeometry args={[2, 0.1, 0.5]} />
        <primitive object={markingMaterial} />
      </mesh>
    </group>
  )
}

function UndercarriagePlasmaLights() {
  const plasmaRef = useRef<THREE.Group>(null)

  const plasmaMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#00aaff",
      emissive: "#0088ff",
      emissiveIntensity: 1.5,
      transparent: true,
      opacity: 0.8,
    })
  }, [])

  useFrame((state) => {
    if (plasmaRef.current) {
      plasmaRef.current.children.forEach((light, index) => {
        if (light instanceof THREE.Mesh && light.material instanceof THREE.MeshStandardMaterial) {
          const pulse = Math.sin(state.clock.elapsedTime * 4 + index * Math.PI * 0.66) * 0.3 + 0.7
          light.material.emissiveIntensity = 1.0 + pulse * 1.0
        }
      })
    }
  })

  // Three plasma engine positions (triangle vertices underneath)
  const plasmaPositions = useMemo(
    () => [
      [0, -1.5, 20], // Front engine
      [-20, -1.5, -10], // Left engine
      [20, -1.5, -10], // Right engine
    ],
    [],
  )

  return (
    <group ref={plasmaRef}>
      {plasmaPositions.map((position, index) => (
        <group key={index} position={position}>
          {/* Main plasma light */}
          <mesh>
            <sphereGeometry args={[1.5, 16, 16]} />
            <primitive object={plasmaMaterial} />
          </mesh>

          {/* Plasma glow ring */}
          <mesh>
            <torusGeometry args={[2, 0.5, 8, 32]} />
            <primitive object={plasmaMaterial} />
          </mesh>

          {/* Engine housing */}
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[2.5, 2.5, 1, 16]} />
            <meshStandardMaterial color="#0a0a0a" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function StealthPanelDetails() {
  const panelMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#0f0f0f",
      metalness: 0.4,
      roughness: 0.7,
    })
  }, [])

  const stealthPanels = useMemo(
    () => [
      // Central spine
      { pos: [0, 0.95, 0], size: [0.3, 0.05, 40], rot: [0, 0, 0] },

      // Stealth panel lines
      { pos: [-8, 0.95, 12], size: [0.2, 0.05, 20], rot: [0, Math.PI / 8, 0] },
      { pos: [8, 0.95, 12], size: [0.2, 0.05, 20], rot: [0, -Math.PI / 8, 0] },

      { pos: [-15, 0.95, 5], size: [0.2, 0.05, 25], rot: [0, Math.PI / 6, 0] },
      { pos: [15, 0.95, 5], size: [0.2, 0.05, 25], rot: [0, -Math.PI / 6, 0] },

      // Cross panels
      { pos: [0, 0.95, 15], size: [20, 0.05, 0.2], rot: [0, 0, 0] },
      { pos: [0, 0.95, 5], size: [30, 0.05, 0.2], rot: [0, 0, 0] },
      { pos: [0, 0.95, -5], size: [35, 0.05, 0.2], rot: [0, 0, 0] },

      // Wing edge details
      { pos: [-25, 0.95, 8], size: [0.15, 0.05, 20], rot: [0, Math.PI / 4, 0] },
      { pos: [25, 0.95, 8], size: [0.15, 0.05, 20], rot: [0, -Math.PI / 4, 0] },
    ],
    [],
  )

  return (
    <group>
      {stealthPanels.map((panel, index) => (
        <mesh key={index} position={panel.pos} rotation={panel.rot}>
          <boxGeometry args={panel.size} />
          <primitive object={panelMaterial} />
        </mesh>
      ))}
    </group>
  )
}
