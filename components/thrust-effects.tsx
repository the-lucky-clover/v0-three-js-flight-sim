"use client"

import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

interface ThrustEffectsProps {
  flightState: {
    thrust: number
    antiGravity: number
    velocity: THREE.Vector3
  }
}

export default function ThrustEffects({ flightState }: ThrustEffectsProps) {
  const thrustRef = useRef<THREE.Group>(null)
  const antiGravRef = useRef<THREE.Group>(null)

  // Thrust positions (rear of craft)
  const thrustPositions = useMemo(
    () => [
      [0, -1, -25], // Center rear
      [-12, -1, -18], // Left rear
      [12, -1, -18], // Right rear
    ],
    [],
  )

  // Anti-gravity positions (plasma rings)
  const antiGravPositions = useMemo(
    () => [
      [0, -2, 28], // Top vertex
      [-24.25, -2, -14], // Bottom left
      [24.25, -2, -14], // Bottom right
    ],
    [],
  )

  useFrame((state) => {
    // Thrust effects
    if (thrustRef.current) {
      thrustRef.current.children.forEach((thruster, index) => {
        if (thruster instanceof THREE.Mesh && thruster.material instanceof THREE.MeshStandardMaterial) {
          const material = thruster.material

          // Thrust intensity based on flight state
          const thrustIntensity = Math.abs(flightState.thrust) * 0.8 + 0.2
          const flicker = Math.sin(state.clock.elapsedTime * 20 + index * 2) * 0.1 + 0.9

          material.emissiveIntensity = thrustIntensity * flicker

          // Scale based on thrust
          const scale = 0.5 + thrustIntensity * 1.5
          thruster.scale.setScalar(scale)
        }
      })
    }

    // Anti-gravity effects
    if (antiGravRef.current) {
      antiGravRef.current.children.forEach((antiGrav, index) => {
        if (antiGrav instanceof THREE.Mesh && antiGrav.material instanceof THREE.MeshStandardMaterial) {
          const material = antiGrav.material

          // Anti-gravity intensity
          const antiGravIntensity = flightState.antiGravity
          const pulse = Math.sin(state.clock.elapsedTime * 3 + index * Math.PI * 0.66) * 0.3 + 0.7

          material.emissiveIntensity = antiGravIntensity * pulse
          material.opacity = antiGravIntensity * 0.6 + 0.1

          // Rotation effect
          antiGrav.rotation.y += 0.05 * antiGravIntensity
        }
      })
    }
  })

  const thrustMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#ff4400",
      emissive: "#ff2200",
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0.8,
    })
  }, [])

  const antiGravMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#00aaff",
      emissive: "#0088ff",
      emissiveIntensity: 0.3,
      transparent: true,
      opacity: 0.4,
    })
  }, [])

  return (
    <group>
      {/* Thrust Effects */}
      <group ref={thrustRef}>
        {thrustPositions.map((position, index) => (
          <mesh key={index} position={position}>
            <coneGeometry args={[1.5, 6, 8]} />
            <primitive object={thrustMaterial} />
          </mesh>
        ))}
      </group>

      {/* Anti-Gravity Effects */}
      <group ref={antiGravRef}>
        {antiGravPositions.map((position, index) => (
          <mesh key={index} position={position}>
            <cylinderGeometry args={[8, 8, 0.5, 32]} />
            <primitive object={antiGravMaterial} />
          </mesh>
        ))}
      </group>
    </group>
  )
}
