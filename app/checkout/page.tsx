"use client"

import { Navbar } from "@/components/ui/navbar"
import { useAuth } from "@/context/auth-context"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import Link from "next/link"
import { modules } from "@/lib/modules-data"
import { Lock, Check } from "lucide-react"

export default function CheckoutPage() {
  const { isAuthenticated, user } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const moduleId = searchParams.get("moduleId")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const module = modules.find((m) => m.id === moduleId)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    }
    if (!module) {
      router.push("/modules")
    }
  }, [isAuthenticated, module, router])

  const handlePayment = async () => {
    setLoading(true)
    setError("")
    try {
      // TODO: Integrate with Razorpay payment gateway
      console.log("Processing payment for module:", module?.id)
      await new Promise((resolve) => setTimeout(resolve, 2000))
      router.push(`/modules/${moduleId}?enrolled=true`)
    } catch (err) {
      setError("Payment failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (!isAuthenticated || !module) return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          href={`/modules/${moduleId}`}
          className="text-primary hover:underline text-sm font-medium mb-8 inline-block"
        >
          ← Back to module
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-lg p-8">
              <h1 className="text-3xl font-bold text-foreground mb-8">Complete Your Purchase</h1>

              {/* Student Info */}
              <div className="mb-8 pb-8 border-b border-border">
                <h2 className="text-lg font-semibold text-foreground mb-4">Student Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-muted-foreground mb-1">Name</label>
                    <p className="text-foreground font-medium">{user?.name}</p>
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-1">Email</label>
                    <p className="text-foreground font-medium">{user?.email}</p>
                  </div>
                </div>
              </div>

              {/* Module Details */}
              <div className="mb-8 pb-8 border-b border-border">
                <h2 className="text-lg font-semibold text-foreground mb-4">Course Details</h2>
                <div className="bg-muted/30 rounded-lg p-4 space-y-3">
                  <h3 className="font-semibold text-foreground">{module.title}</h3>
                  <p className="text-sm text-muted-foreground">{module.description}</p>
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <span>{module.duration} hours</span>
                    <span>{module.lessons.length} lessons</span>
                    <span>{module.assignments.length} assignments</span>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="mb-8">
                <h2 className="text-lg font-semibold text-foreground mb-4">Payment Method</h2>
                <div className="border-2 border-primary rounded-lg p-4 flex items-center gap-3 bg-primary/5">
                  <div className="w-12 h-8 bg-primary rounded flex items-center justify-center">
                    <span className="text-primary-foreground text-xs font-bold">RP</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Razorpay</p>
                    <p className="text-xs text-muted-foreground">Secure payment processing</p>
                  </div>
                </div>
              </div>

              {/* Security Info */}
              <div className="bg-secondary/10 border border-secondary/30 rounded-lg p-4 flex gap-3">
                <Lock className="text-secondary flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-sm font-medium text-foreground">Secure Checkout</p>
                  <p className="text-xs text-muted-foreground">
                    Your payment is protected with industry-standard encryption
                  </p>
                </div>
              </div>

              {error && <div className="mt-6 p-4 bg-destructive/10 text-destructive rounded-lg text-sm">{error}</div>}
            </div>
          </div>

          {/* Price Summary */}
          <aside className="lg:col-span-1">
            <div className="bg-card border border-border rounded-lg p-6 sticky top-20 h-fit">
              <h3 className="text-lg font-semibold text-foreground mb-6">Order Summary</h3>

              <div className="space-y-4 mb-6 pb-6 border-b border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Course Price</span>
                  <span className="text-foreground font-medium">${module.price}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (0%)</span>
                  <span className="text-foreground font-medium">$0</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="font-semibold text-foreground">Total</span>
                <span className="text-3xl font-bold text-primary">${module.price}</span>
              </div>

              <button
                onClick={handlePayment}
                disabled={loading}
                className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Processing..." : "Pay Now with Razorpay"}
              </button>

              <div className="mt-6 space-y-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-secondary" />
                  <span>30-day money-back guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-secondary" />
                  <span>Lifetime access to course</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-secondary" />
                  <span>Full support included</span>
                </div>
              </div>

              <Link
                href={`/modules/${moduleId}`}
                className="block text-center mt-6 py-2 text-primary font-medium hover:underline"
              >
                Continue browsing
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}
