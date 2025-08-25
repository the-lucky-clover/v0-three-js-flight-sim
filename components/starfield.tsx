"use client"

import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

export default function Starfield() {
  const starsRef = useRef<THREE.Points>(null)

  const starGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    const starCount = 10000
    const positions = new Float32Array(starCount * 3)
    const colors = new Float32Array(starCount * 3)

    for (let i = 0; i < starCount; i++) {
      // Random positions in a large sphere
      const radius = 8000 + Math.random() * 2000
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = radius * Math.cos(phi)

      // Star colors (white, blue, yellow, red)
      const colorType = Math.random()
      if (colorType < 0.7) {
        // White stars
        colors[i * 3] = 1
        colors[i * 3 + 1] = 1
        colors[i * 3 + 2] = 1
      } else if (colorType < 0.85) {
        // Blue stars
        colors[i * 3] = 0.7
        colors[i * 3 + 1] = 0.8
        colors[i * 3 + 2] = 1
      } else if (colorType < 0.95) {
        // Yellow stars
        colors[i * 3] = 1
        colors[i * 3 + 1] = 1
        colors[i * 3 + 2] = 0.7
      } else {
        // Red stars
        colors[i * 3] = 1
        colors[i * 3 + 1] = 0.7
        colors[i * 3 + 2] = 0.7
      }
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3))

    return geometry
  }, [])

  const starMaterial = useMemo(() => {
    return new THREE.PointsMaterial({
      size: 3,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
    })
  }, [])

  useFrame(() => {
    if (starsRef.current) {
      starsRef.current.rotation.y += 0.0001
    }
  })

  return <points ref={starsRef} geometry={starGeometry} material={starMaterial} />
}
