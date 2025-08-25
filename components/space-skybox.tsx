"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

export default function SpaceSkybox() {
  const skyboxRef = useRef<THREE.Mesh>(null)

  // Create gradient material for space/atmosphere effect
  const skyboxMaterial = new THREE.ShaderMaterial({
    uniforms: {
      topColor: { value: new THREE.Color(0x0077be) },
      bottomColor: { value: new THREE.Color(0x000000) },
      offset: { value: 33 },
      exponent: { value: 0.6 },
    },
    vertexShader: `
      varying vec3 vWorldPosition;
      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 bottomColor;
      uniform float offset;
      uniform float exponent;
      varying vec3 vWorldPosition;
      void main() {
        float h = normalize(vWorldPosition + offset).y;
        gl_FragColor = vec4(mix(bottomColor, topColor, max(pow(max(h, 0.0), exponent), 0.0)), 1.0);
      }
    `,
    side: THREE.BackSide,
  })

  useFrame(() => {
    if (skyboxRef.current) {
      // Subtle animation of the skybox
      skyboxRef.current.rotation.y += 0.0002
    }
  })

  return (
    <mesh ref={skyboxRef} scale={[5000, 5000, 5000]}>
      <sphereGeometry args={[1, 32, 32]} />
      <primitive object={skyboxMaterial} />
    </mesh>
  )
}
