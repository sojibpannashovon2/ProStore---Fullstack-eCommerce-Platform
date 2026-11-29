import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Return & Refund Policy",
  description: "Kinora return and refund policy for the Bangladesh market.",
}

export default function ReturnsPage() {
  return (
    <div className="wrapper prose mx-auto max-w-3xl py-10">
      <h1>Return &amp; Refund Policy</h1>
      <p>Last updated: 2026-11-29</p>
      <h2>Return window</h2>
      <p>
        You may request a return within 7 days of delivery for eligible products
        that are unused and in their original packaging.
      </p>
      <h2>Refunds</h2>
      <p>
        Approved refunds are returned to the original payment method. Cash on
        Delivery refunds are processed via mobile financial service or bank
        transfer.
      </p>
      <h2>Non-returnable items</h2>
      <p>
        Perishable goods, intimate apparel and items marked as final sale cannot
        be returned.
      </p>
    </div>
  )
}