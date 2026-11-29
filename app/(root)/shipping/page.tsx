import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Shipping Policy",
  description: "Delivery zones, fees and timelines across Bangladesh.",
}

export default function ShippingPage() {
  return (
    <div className="wrapper prose mx-auto max-w-3xl py-10">
      <h1>Shipping Policy</h1>
      <p>Last updated: 2026-11-29</p>
      <h2>Delivery zones</h2>
      <ul>
        <li>Inside Dhaka: ৳60–৳80, 1–2 business days.</li>
        <li>Sub-Dhaka: ৳80–৳120, 2–3 business days.</li>
        <li>Outside Dhaka: ৳120–৳150, 3–5 business days.</li>
      </ul>
      <h2>Free delivery</h2>
      <p>Orders above ৳1,500 qualify for free delivery inside Dhaka.</p>
      <h2>Tracking</h2>
      <p>
        You will receive a tracking update once your order is handed to the
        courier partner.
      </p>
    </div>
  )
}