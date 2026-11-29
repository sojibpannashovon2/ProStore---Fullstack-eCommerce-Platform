"use client"

import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"

const STORAGE_KEY = "kinora-consent"

export function ConsentBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) setVisible(true)
    else if (stored === "accepted") loadAnalytics()
  }, [])

  function decide(value: "accepted" | "rejected") {
    localStorage.setItem(STORAGE_KEY, value)
    setVisible(false)
    if (value === "accepted") loadAnalytics()
  }

  if (!visible) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t bg-card p-4 shadow-lg">
      <div className="wrapper flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-muted-foreground">
          We use cookies for analytics and to improve your experience. You can
          accept or reject non-essential cookies.
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => decide("rejected")}>
            Reject
          </Button>
          <Button size="sm" onClick={() => decide("accepted")}>
            Accept
          </Button>
        </div>
      </div>
    </div>
  )
}

function loadAnalytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID
  if (!id || document.getElementById("ga-script")) return
  const script = document.createElement("script")
  script.id = "ga-script"
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
  document.head.appendChild(script)
  const inline = document.createElement("script")
  inline.innerHTML = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`
  document.head.appendChild(inline)
}