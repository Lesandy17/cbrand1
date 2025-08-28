"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { signInWithEmail, signInWithGoogle, logOut } from "@/lib/firebase"
import { useToast } from "@/components/ui/use-toast"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { User, LogOut, ShoppingBag, CreditCard, Heart, Settings } from "lucide-react"
import Link from "next/link"
import { Logo } from "@/components/logo"

export default function ProfilePage() {
  const { user, loading: authLoading, logout } = useAuth();
  const [tab, setTab] = useState("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    if (tab === "login") {
      const { user, error } = await signInWithEmail(email, password)
      if (error) {
        setError(error)
        setLoading(false)
        toast({ title: "Login failed", description: error, variant: "destructive" })
        return router.push("/")
      }
      setLoading(false)
      toast({ title: "Logged in successfully", description: "Welcome back!", variant: "success" })
      return router.push("/")
    } else {
      setError("Sign up is not implemented yet.")
      setLoading(false)
      toast({ title: "Sign up not implemented", description: "Please use login.", variant: "destructive" })
      return router.push("/")
    }
  }

  const handleGoogleLogin = async () => {
    setLoading(true)
    setError("")
    const { user, error } = await signInWithGoogle()
    if (error) {
      setError(error)
      setLoading(false)
      toast({ title: "Login failed", description: error, variant: "destructive" })
      return router.push("/")
    }
    setLoading(false)
    toast({ title: "Logged in successfully", description: "Welcome back!", variant: "success" })
    return router.push("/")
  }

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="h-8 w-8 border-2 border-red-500 border-t-transparent rounded-full"
        />
      </div>
    )
  }


  // Removed automatic admin redirect so admins can view their profile page

  if (user) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center px-4 pt-24">
        <div className="w-full max-w-md mt-12">
          <div className="flex flex-col items-center mb-8 text-center">
            <h1 className="font-bold text-2xl md:text-3xl mb-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">Reptile Factory</h1>
            <p className="text-lg md:text-xl text-sky-300 mt-0 mb-2">Premium streetwear for the bold</p>
          </div>
          <div className="bg-dark-800 rounded-lg shadow-xl p-8 flex flex-col items-center">
            <User className="w-12 h-12 mb-4 text-sky-400" />
            <div className="text-white text-lg font-semibold mb-2">{user.email || user.displayName || "User"}</div>
            <div className="text-gray-400 text-sm mb-6">Welcome to your profile!</div>
            <Button className="mb-4 w-full" onClick={() => router.push("/profile/orders")}>My Orders</Button>
            <Button variant="outline" className="w-full" onClick={logout}>Log Out</Button>
          </div>
        </div>
      </div>
    )
  }

  // Not logged in: show login form
  return (
    <div className="min-h-screen bg-black flex justify-center px-4 pt-24">
      <div className="w-full max-w-md mt-12">
        {/* Centered Title and Subtitle */}
        <div className="flex flex-col items-center mb-8 text-center">
          <h1 className="font-bold text-2xl md:text-3xl mb-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">Reptile Factory</h1>
          <p className="text-lg md:text-xl text-sky-300 mt-0 mb-2">Premium streetwear for the bold</p>
        </div>
        {/* Card */}
        <div className="bg-dark-800 rounded-lg shadow-xl p-8">
          {/* Tabs */}
          <div className="flex justify-center gap-8 mb-8">
            <button
              className={`font-semibold text-lg pb-2 border-b-2 transition-colors ${tab === "login" ? "border-white text-white" : "border-transparent text-gray-400"}`}
              onClick={() => setTab("login")}
            >
              Login
            </button>
            <button
              className={`font-semibold text-lg pb-2 border-b-2 transition-colors ${tab === "signup" ? "border-white text-white" : "border-transparent text-gray-400"}`}
              onClick={() => setTab("signup")}
            >
              Sign Up
            </button>
          </div>
          {/* Form */}
          {error && (
            <div className="mb-4 text-red-400 text-center font-semibold">{error}</div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 bg-dark-900 border border-dark-700 rounded-lg text-white placeholder-gray-400"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-white mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 bg-dark-900 border border-dark-700 rounded-lg text-white placeholder-gray-400"
                placeholder="Enter your password"
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <input type="checkbox" id="remember" className="accent-pink-600" />
                <label htmlFor="remember" className="text-white text-sm">Remember me</label>
              </div>
              <Link href="/forgot-password" className="text-sm text-red-500 hover:underline">Forgot password?</Link>
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-lg"
            >
              {tab === "login" ? (loading ? "Signing in..." : "Sign in") : (loading ? "Signing up..." : "Sign up")}
            </Button>
          </form>
          <div className="mt-8 text-center text-gray-400">Or continue with</div>
          <Button
            variant="outline"
            className="w-full mt-4 flex items-center justify-center gap-2 border-white text-white"
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
          >
            <span className="material-icons text-lg">G</span> Google
          </Button>
        </div>
      </div>
    </div>
  )
}
