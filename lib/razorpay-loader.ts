// Helper function to load Razorpay script
export function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    // Check if Razorpay is already available
    if (typeof window !== "undefined" && window.Razorpay) {
      console.log("Razorpay already loaded")
      resolve(true)
      return
    }

    // Create and append script
    const script = document.createElement("script")
    script.src = "https://checkout.razorpay.com/v1/checkout.js"
    script.async = true
    script.defer = true

    script.onload = () => {
      console.log("Razorpay script loaded successfully")
      resolve(true)
    }

    script.onerror = () => {
      console.error("Failed to load Razorpay script")
      resolve(false)
    }

    document.body.appendChild(script)
  })
}

// Initialize Razorpay with proper configuration
export function initializeRazorpay() {
  if (typeof window !== "undefined" && window.Razorpay) {
    try {
      // Apply any global configurations if needed
      if (typeof window.Razorpay.configure === "function") {
        window.Razorpay.configure({
          compatibility: true,
        })
      }
      return true
    } catch (error) {
      console.error("Error initializing Razorpay:", error)
      return false
    }
  }
  return false
}
