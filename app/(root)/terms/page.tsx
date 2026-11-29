import type { Metadata } from "next"

import { APP_NAME } from "@/constants"

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms governing the use of the Kinora marketplace.",
}

export default function TermsPage() {
  return (
    <div className="wrapper prose mx-auto max-w-3xl py-10">
      <h1>Terms &amp; Conditions</h1>
      <p>Last updated: 2026-11-29</p>
      <p>
        By accessing {APP_NAME} you agree to be bound by these Terms &amp;
        Conditions.
      </p>
      <h2>Accounts</h2>
      <p>
        You are responsible for maintaining the confidentiality of your account
        and for all activity that occurs under it.
      </p>
      <h2>Orders and payments</h2>
      <p>
        All prices are shown in the applicable currency. Orders are confirmed
        only after payment is verified by the payment provider.
      </p>
      <h2>Prohibited conduct</h2>
      <p>
        Fraudulent orders, abuse of promotions, and interference with the
        platform are prohibited and may result in account termination.
      </p>
    </div>
  )
}