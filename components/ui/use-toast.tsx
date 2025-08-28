"use client"

import type React from "react"

// Simple toast component for notifications
import { createContext, useContext, useState } from "react"

type ToastVariant = "default" | "destructive" | "success"

type ToastProps = {
  title: string
  description: string
  variant?: ToastVariant
}

type ToastContextType = {
  toast: (props: ToastProps) => void
  toasts: ToastProps[]
  dismissToast: (index: number) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastProps[]>([])

  const toast = (props: ToastProps) => {
    setToasts((prev) => [...prev, props])
    setTimeout(() => {
      setToasts((prev) => prev.slice(1))
    }, 3000)
  }

  const dismissToast = (index: number) => {
    setToasts((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <ToastContext.Provider value={{ toast, toasts, dismissToast }}>
      {children}
      <div className="fixed bottom-0 right-0 p-4 space-y-2 z-50">
        {toasts.map((t, i) => (
          <div
            key={i}
            className={`p-4 rounded-md shadow-lg ${
              t.variant === "destructive"
                ? "bg-red-600 text-white"
                : t.variant === "success"
                  ? "bg-green-600 text-white"
                  : "bg-dark-800 text-white"
            }`}
          >
            <div className="font-semibold">{t.title}</div>
            <div className="text-sm">{t.description}</div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => {
  const context = useContext(ToastContext)
  if (context === undefined) {
    throw new Error("useToast must be used within a ToastProvider")
  }
  return context
}
