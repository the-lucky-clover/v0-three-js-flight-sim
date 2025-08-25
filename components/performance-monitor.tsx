"use client"

import { useEffect, useState } from "react"

export default function PerformanceMonitor() {
  const [fps, setFps] = useState(0)
  const [memory, setMemory] = useState(0)

  useEffect(() => {
    let frameCount = 0
    let lastTime = performance.now()

    const updateStats = () => {
      frameCount++
      const currentTime = performance.now()

      if (currentTime >= lastTime + 1000) {
        setFps(Math.round((frameCount * 1000) / (currentTime - lastTime)))
        frameCount = 0
        lastTime = currentTime

        // Memory usage (if available)
        if ("memory" in performance) {
          const memInfo = (performance as any).memory
          setMemory(Math.round(memInfo.usedJSHeapSize / 1048576)) // Convert to MB
        }
      }

      requestAnimationFrame(updateStats)
    }

    updateStats()
  }, [])

  return (
    <div className="absolute top-4 right-4 text-white font-mono text-xs z-10">
      <div className="bg-black/70 p-2 rounded border border-green-500/30">
        <div className="text-green-400">PERFORMANCE</div>
        <div className="text-white">FPS: {fps}</div>
        {memory > 0 && <div className="text-white">MEM: {memory}MB</div>}
        <div className="text-gray-400 text-[10px] mt-1">WebGL Active</div>
      </div>
    </div>
  )
}
