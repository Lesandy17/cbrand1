"use client"

import { useState, useEffect } from "react"

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [clicked, setClicked] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // Check if device is mobile (Android or iOS)
    const checkMobile = () => {
      const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera
      const isAndroid = /android/i.test(userAgent)
      const isIOS = /iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream
      return isAndroid || isIOS
    }

    setIsMobile(checkMobile())

    // Only add event listeners if not on mobile
    if (!checkMobile()) {
      const updatePosition = (e: MouseEvent) => {
        setPosition({ x: e.clientX, y: e.clientY })
      }

      const handleClick = () => {
        setClicked(true)
        setTimeout(() => setClicked(false), 300)
      }

      window.addEventListener("mousemove", updatePosition)
      window.addEventListener("click", handleClick)

      return () => {
        window.removeEventListener("mousemove", updatePosition)
        window.removeEventListener("click", handleClick)
      }
    }
  }, [])

  // Don't render the cursor on mobile devices
  if (isMobile) return null

  return (
    <div
      className={`custom-cursor ${clicked ? "cursor-click" : ""}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    />
  )
}
