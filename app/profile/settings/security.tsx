"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function SecuritySettings() {
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChangePassword = async () => {
    setLoading(true)
    // TODO: Implement password change logic
    setTimeout(() => setLoading(false), 1000)
  }

  return (
    <div className="min-h-screen bg-dark-900 py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto bg-dark-800 rounded-lg p-8">
          <h1 className="text-2xl font-bold mb-6">Security Settings</h1>
          <div className="mb-4">
            <label className="block mb-2 text-gray-400">New Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full p-2 rounded bg-dark-600 text-white border border-dark-500"
              placeholder="Enter new password"
            />
          </div>
          <Button onClick={handleChangePassword} disabled={loading} className="w-full">
            {loading ? "Changing..." : "Change Password"}
          </Button>
        </div>
      </div>
    </div>
  )
}
