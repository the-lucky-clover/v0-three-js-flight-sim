"use client"

export default function LoadingScreen() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color="#00ff00" wireframe />
    </mesh>
  )
}
