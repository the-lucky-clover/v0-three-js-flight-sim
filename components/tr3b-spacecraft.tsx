"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import type * as THREE from "three"
import TR3BHull from "./tr3b-hull"
import PlasmaRings from "./plasma-rings"
import CockpitDome from "./cockpit-dome"
import LandingGear from "./landing-gear"
import AntennaArrays from "./antenna-arrays"
import HullDetails from "./hull-details"
import ThrustEffects from "./thrust-effects"
import { useFlightPhysics } from "@/hooks/use-flight-physics"
import { useFlightControls } from "@/hooks/use-flight-controls"

interface TR3BSpacecraftProps {
  onFlightStateUpdate?: (state: any) => void
}

export default function TR3BSpacecraft({ onFlightStateUpdate }: TR3BSpacecraftProps) {
  const spacecraftRef = useRef<THREE.Group>(null)

  const { getFlightState, setThrust, setPitch, setYaw, setRoll, setAntiGravity } = useFlightPhysics()

  // Setup flight controls
  useFlightControls({
    onThrust: setThrust,
    onPitch: setPitch,
    onYaw: setYaw,
    onRoll: setRoll,
    onAntiGravity: setAntiGravity,
  })

  // Apply physics to spacecraft
  useFrame(() => {
    if (spacecraftRef.current) {
      const flightState = getFlightState()

      // Update position
      spacecraftRef.current.position.copy(flightState.position)

      // Update rotation
      spacecraftRef.current.rotation.copy(flightState.rotation)

      // Update parent component with simplified flight state
      if (onFlightStateUpdate) {
        onFlightStateUpdate({
          position: {
            x: flightState.position.x,
            y: flightState.position.y,
            z: flightState.position.z,
          },
          velocity: {
            x: flightState.velocity.x,
            y: flightState.velocity.y,
            z: flightState.velocity.z,
            length: flightState.velocity.length(),
          },
          thrust: flightState.thrust,
          antiGravity: flightState.antiGravity,
          isLanded: flightState.isLanded,
        })
      }
    }
  })

  return (
    <group ref={spacecraftRef}>
      {/* Main Hull - Now matches the reference image */}
      <TR3BHull />

      {/* Plasma Ring Housings */}
      <PlasmaRings />

      {/* Cockpit Dome */}
      <CockpitDome />

      {/* Landing Gear */}
      <LandingGear />

      {/* Antenna Arrays */}
      <AntennaArrays />

      {/* Hull Surface Details */}
      <HullDetails />

      {/* Thrust Effects */}
      <ThrustEffects flightState={getFlightState()} />
    </group>
  )
}
