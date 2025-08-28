"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { motion } from "framer-motion"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { signInWithEmail, signUpWithEmail, signInWithGoogle } from "@/lib/firebase"
import { useAuth } from "@/lib/auth-context"
import { FcGoogle } from "react-icons/fc"

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [activeTab, setActiveTab] = useState("login")
  const router = useRouter()
  const { user, loading } = useAuth()

  // Redirect if user is already logged in
  useEffect(() => {
    if (user && !loading) {
      router.push("/profile")
    }
  }, [user, loading, router])

  const handleLoginSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    const formData = new FormData(e.currentTarget)
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    try {
      const { user, error } = await signInWithEmail(email, password)

      if (error) {
        setError(error)
        return
      }

      if (user) {
        router.push("/profile")
      }
    } catch (err) {
      setError("An error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignupSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    const formData = new FormData(e.currentTarget)
    const email = formData.get("email") as string
    const password = formData.get("password") as string
    const confirmPassword = formData.get("confirmPassword") as string

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      setIsLoading(false)
      return
    }

    try {
      const { user, error } = await signUpWithEmail(email, password)

      if (error) {
        setError(error)
        return
      }

      if (user) {
        // Switch to login tab after successful signup
        setActiveTab("login")
        setError("")
      }
    } catch (err) {
      setError("An error occurred during signup. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setIsLoading(true)
    setError("")

    try {
      const { user, error } = await signInWithGoogle()

      if (error) {
        setError(error)
        return
      }

      if (user) {
        router.push("/profile")
      }
    } catch (err) {
      setError("An error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (loading) {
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-600 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-dark-800 p-8 rounded-lg shadow-xl border border-dark-600">
          <div className="mb-6 flex flex-col items-center justify-center text-center">
            <h1 className="font-bold text-2xl md:text-3xl mb-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">Reptile Factory</h1>
            <p className="text-base md:text-lg text-sky-300 mb-2">Premium streetwear for the bold</p>
          </div>

          <Tabs defaultValue="login" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6 border border-gray-600 rounded-lg overflow-hidden">
              <TabsTrigger value="login" className="border-r border-gray-600">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>

            {activeTab === "login" && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-2 rounded mb-6"
                  >
                    {error}
                  </motion.div>
                )}

                <form onSubmit={handleLoginSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-200">
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full bg-dark-700 border-dark-600 text-white"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div>
                    <label htmlFor="password" className="block text-sm font-medium mb-2 text-gray-200">
                      Password
                    </label>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      required
                      className="w-full bg-dark-700 border-dark-600 text-white"
                      placeholder="Enter your password"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="flex items-center">
                      <input type="checkbox" className="form-checkbox bg-dark-700 border-dark-600 rounded" />
                      <span className="ml-2 text-sm text-gray-200">Remember me</span>
                    </label>
                    <Link href="/forgot-password" className="text-sm text-red-400 hover:text-red-300">
                      Forgot password?
                    </Link>
                  </div>

                  <Button type="submit" className="w-full" variant="accent" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                          className="mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full"
                        />
                        Signing in...
                      </>
                    ) : (
                      "Sign in"
                    )}
                  </Button>

                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-dark-600"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-dark-800 text-gray-400">Or continue with</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <Button
                      variant="outline"
                      type="button"
                      className="w-full flex items-center justify-center gap-2"
                      onClick={handleGoogleSignIn}
                      disabled={isLoading}
                    >
                      <FcGoogle className="h-5 w-5" />
                      Google
                    </Button>
                  </div>
                </form>
              </motion.div>
            )}

            {activeTab === "signup" && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-2 rounded mb-6"
                  >
                    {error}
                  </motion.div>
                )}

                <form onSubmit={handleSignupSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium mb-2 text-gray-200">
                        First Name
                      </label>
                      <Input
                        id="firstName"
                        name="firstName"
                        type="text"
                        required
                        className="w-full bg-dark-700 border-dark-600 text-white"
                        placeholder="First Name"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium mb-2 text-gray-200">
                        Last Name
                      </label>
                      <Input
                        id="lastName"
                        name="lastName"
                        type="text"
                        required
                        className="w-full bg-dark-700 border-dark-600 text-white"
                        placeholder="Last Name"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="signupEmail" className="block text-sm font-medium mb-2 text-gray-200">
                      Email
                    </label>
                    <Input
                      id="signupEmail"
                      name="email"
                      type="email"
                      required
                      className="w-full bg-dark-700 border-dark-600 text-white"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div>
                    <label htmlFor="signupPassword" className="block text-sm font-medium mb-2 text-gray-200">
                      Password
                    </label>
                    <Input
                      id="signupPassword"
                      name="password"
                      type="password"
                      required
                      className="w-full bg-dark-700 border-dark-600 text-white"
                      placeholder="Create a password"
                    />
                  </div>

                  <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2 text-gray-200">
                      Confirm Password
                    </label>
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      required
                      className="w-full bg-dark-700 border-dark-600 text-white"
                      placeholder="Confirm your password"
                    />
                  </div>

                  <div className="flex items-center">
                    <input type="checkbox" className="form-checkbox bg-dark-700 border-dark-600 rounded" required />
                    <span className="ml-2 text-sm text-gray-200">
                      I agree to the{" "}
                      <Link href="/terms" className="text-red-400 hover:text-red-300">
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link href="/privacy" className="text-red-400 hover:text-red-300">
                        Privacy Policy
                      </Link>
                    </span>
                  </div>

                  <Button type="submit" className="w-full" variant="accent" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                          className="mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full"
                        />
                        Creating Account...
                      </>
                    ) : (
                      "Create Account"
                    )}
                  </Button>
                </form>
              </motion.div>
            )}
          </Tabs>
        </div>
      </motion.div>
    </div>
  )
}
