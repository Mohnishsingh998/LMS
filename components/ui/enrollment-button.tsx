"use client"

import Link from "next/link"
import { ShoppingCart } from "lucide-react"

interface EnrollmentButtonProps {
  moduleId: string
  price: number
  isFree?: boolean
  isEnrolled?: boolean
}

export function EnrollmentButton({ moduleId, price, isFree, isEnrolled }: EnrollmentButtonProps) {
  if (isEnrolled) {
    return (
      <Link
        href={`/modules/${moduleId}`}
        className="px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:bg-secondary/90 transition inline-flex items-center gap-2"
      >
        Continue Learning
      </Link>
    )
  }

  if (isFree) {
    return (
      <Link
        href={`/modules/${moduleId}`}
        className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition inline-flex items-center gap-2"
      >
        Start Learning
      </Link>
    )
  }

  return (
    <Link
      href={`/checkout?moduleId=${moduleId}`}
      className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition inline-flex items-center gap-2"
    >
      <ShoppingCart size={18} />
      Enroll Now - ${price}
    </Link>
  )
}
