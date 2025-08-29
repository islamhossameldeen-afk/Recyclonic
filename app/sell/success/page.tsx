"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Calendar, Truck, ArrowRight } from "lucide-react"

export default function RecycleSuccessPage() {
  const [requestDetails, setRequestDetails] = useState({
    id: "Processing...",
    date: new Date().toLocaleDateString(),
  })

  useEffect(() => {
    // Get request ID from session storage
    const requestId = sessionStorage.getItem("lastRecycleRequestId") || "unknown";
    
    // Update request details with real data
    setRequestDetails(prev => ({
      ...prev,
      id: requestId
    }))
  }, [])

  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-2xl mx-auto text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900 mb-4">
          <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
        </div>
        <h1 className="text-3xl font-bold mb-2">Recycle Request Submitted!</h1>
        <p className="text-muted-foreground">
          Thank you for choosing to recycle with us. Your request has been received and is being processed.
        </p>
      </div>

      <Card className="max-w-2xl mx-auto mb-8">
        <CardHeader>
          <CardTitle>Request Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Request Number</p>
              <p className="font-medium">{requestDetails.id}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Date</p>
              <p className="font-medium">{requestDetails.date}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="max-w-2xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">What's Next?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mb-4">
                  <Calendar className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="font-semibold mb-2">Request Processing</h3>
                <p className="text-sm text-muted-foreground">
                  We're reviewing your recycle request. You'll receive a call to confirm the details.
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mb-4">
                  <Truck className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="font-semibold mb-2">Pickup Scheduling</h3>
                <p className="text-sm text-muted-foreground">
                  Our team will contact you to schedule a convenient pickup time for your device.
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="font-semibold mb-2">Completion</h3>
                <p className="text-sm text-muted-foreground">
                  After pickup, we'll evaluate your device and process your recycling request.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild variant="outline">
            <Link href="/track">Track Your Request</Link>
          </Button>
          <Button asChild>
            <Link href="/">
              Continue Shopping <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}