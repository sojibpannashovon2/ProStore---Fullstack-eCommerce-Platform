import type { Metadata } from "next"

import { APP_NAME } from "@/constants"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Kinora collects, uses and protects your personal data.",
}

export default function PrivacyPolicyPage() {
  return (
    <div className="wrapper prose mx-auto max-w-3xl py-10">
      <h1>Privacy Policy</h1>
      <p>Last updated: 2026-11-29</p>
      <p>
        This Privacy Policy explains how {APP_NAME} collects, uses and safeguards
        your personal information when you use our platform.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Account details (name, email, phone number, delivery address).</li>
        <li>Order and payment history.</li>
        <li>Technical data such as IP address and device/browser information.</li>
      </ul>
      <h2>How we use your data</h2>
      <ul>
        <li>To process orders and deliver products.</li>
        <li>To provide customer support and security alerts.</li>
        <li>To improve our services and prevent fraud.</li>
      </ul>
      <h2>Your rights</h2>
      <p>
        You may request access, correction or deletion of your personal data by
        contacting us through the Contact page.
      </p>
    </div>
  )
}