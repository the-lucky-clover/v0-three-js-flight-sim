"use client"

import { useMemo } from "react"
import * as THREE from "three"

export default function HullDetails() {
  return (
    <group>
      {/* Simplified but visible hull details */}
      <PanelLines />
      <SensorArrays />
      <PowerCore />
      <VentilationGrilles />
      <AccessPorts />
    </group>
  )
}

function PanelLines() {
  const lineMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#444444",
      metalness: 0.8,
      roughness: 0.3,
    })
  }, [])

  const linePositions = useMemo(
    () => [
      // Longitudinal lines
      { pos: [0, 4.2, 0], size: [0.3, 0.1, 50] },
      { pos: [-10, 4.2, 5], size: [0.3, 0.1, 30] },
      { pos: [10, 4.2, 5], size: [0.3, 0.1, 30] },

      // Cross lines
      { pos: [0, 4.2, 10], size: [20, 0.1, 0.3] },
      { pos: [0, 4.2, -5], size: [25, 0.1, 0.3] },
    ],
    [],
  )

  return (
    <group>
      {linePositions.map((line, index) => (
        <mesh key={index} position={line.pos}>
          <boxGeometry args={line.size} />
          <primitive object={lineMaterial} />
        </mesh>
      ))}
    </group>
  )
}

function SensorArrays() {
  const sensorMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#00aaff",
      emissive: "#0066cc",
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.8,
    })
  }, [])

  const sensorPositions = useMemo(
    () => [
      { pos: [0, 4.3, 20], size: [12, 0.1, 1] },
      { pos: [-18, 4.3, -8], size: [8, 0.1, 1] },
      { pos: [18, 4.3, -8], size: [8, 0.1, 1] },
    ],
    [],
  )

  return (
    <group>
      {sensorPositions.map((sensor, index) => (
        <mesh key={index} position={sensor.pos}>
          <boxGeometry args={sensor.size} />
          <primitive object={sensorMaterial} />
        </mesh>
      ))}
    </group>
  )
}

function PowerCore() {
  const coreMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#00ffff",
      emissive: "#0088ff",
      emissiveIntensity: 0.6,
      transparent: true,
      opacity: 0.9,
    })
  }, [])

  return (
    <mesh position={[0, 4.5, 0]}>
      <cylinderGeometry args={[4, 4, 0.5, 16]} />
      <primitive object={coreMaterial} />
    </mesh>
  )
}

function VentilationGrilles() {
  const ventMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#222222",
      metalness: 0.8,
      roughness: 0.6,
    })
  }, [])

  const ventPositions = useMemo(() => [{ pos: [10, 4.1, 0] }, { pos: [-10, 4.1, 0] }, { pos: [0, 4.1, -15] }], [])

  return (
    <group>
      {ventPositions.map((vent, ventIndex) => (
        <group key={ventIndex} position={vent.pos}>
          {/* Vent housing */}
          <mesh>
            <boxGeometry args={[3, 0.3, 2]} />
            <primitive object={ventMaterial} />
          </mesh>

          {/* Vent slats */}
          {Array.from({ length: 5 }, (_, i) => (
            <mesh key={i} position={[0, 0.2, (i - 2) * 0.3]}>
              <boxGeometry args={[2.5, 0.05, 0.1]} />
              <primitive object={ventMaterial} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

function AccessPorts() {
  const portMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#333333",
      metalness: 0.9,
      roughness: 0.2,
    })
  }, [])

  const portPositions = useMemo(() => [{ pos: [6, 4.2, -10] }, { pos: [-6, 4.2, -10] }, { pos: [0, 4.2, 8] }], [])

  return (
    <group>
      {portPositions.map((port, index) => (
        <mesh key={index} position={port.pos}>
          <cylinderGeometry args={[1.5, 1.5, 0.3, 8]} />
          <primitive object={portMaterial} />
        </mesh>
      ))}
    </group>
  )
}
