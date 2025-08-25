"use client"

import { useEffect, useCallback } from "react"

interface FlightControlsProps {
  onThrust: (value: number) => void
  onPitch: (value: number) => void
  onYaw: (value: number) => void
  onRoll: (value: number) => void
  onAntiGravity: (value: number) => void
}

export function useFlightControls({ onThrust, onPitch, onYaw, onRoll, onAntiGravity }: FlightControlsProps) {
  const keysPressed = new Set<string>()

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    keysPressed.add(event.code)
    updateControls()
  }, [])

  const handleKeyUp = useCallback((event: KeyboardEvent) => {
    keysPressed.delete(event.code)
    updateControls()
  }, [])

  const updateControls = useCallback(() => {
    // Thrust controls
    let thrust = 0
    if (keysPressed.has("KeyW") || keysPressed.has("ArrowUp")) thrust += 1
    if (keysPressed.has("KeyS") || keysPressed.has("ArrowDown")) thrust -= 1
    onThrust(thrust)

    // Pitch controls (nose up/down)
    let pitch = 0
    if (keysPressed.has("KeyI")) pitch += 1 // Nose up
    if (keysPressed.has("KeyK")) pitch -= 1 // Nose down
    onPitch(pitch)

    // Yaw controls (turn left/right)
    let yaw = 0
    if (keysPressed.has("KeyA") || keysPressed.has("ArrowLeft")) yaw -= 1
    if (keysPressed.has("KeyD") || keysPressed.has("ArrowRight")) yaw += 1
    onYaw(yaw)

    // Roll controls (bank left/right)
    let roll = 0
    if (keysPressed.has("KeyJ")) roll -= 1 // Roll left
    if (keysPressed.has("KeyL")) roll += 1 // Roll right
    onRoll(roll)

    // Anti-gravity
    let antiGrav = 0
    if (keysPressed.has("Space")) antiGrav = 1
    onAntiGravity(antiGrav)
  }, [onThrust, onPitch, onYaw, onRoll, onAntiGravity])

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)
    }
  }, [handleKeyDown, handleKeyUp])

  return null
}
