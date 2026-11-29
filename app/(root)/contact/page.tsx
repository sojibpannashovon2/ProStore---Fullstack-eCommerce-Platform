import type { Metadata } from "next"

import { APP_NAME } from "@/constants"

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Kinora support team.",
}

export default function ContactPage() {
  return (
    <div className="wrapper prose mx-auto max-w-3xl py-10">
      <h1>Contact Us</h1>
      <p>Questions about an order or the {APP_NAME} platform? Reach us at:</p>
      <ul>
        <li>Email: support@kinora.com</li>
        <li>Phone: +880 1XXX-XXXXXX</li>
        <li>Business hours: 9:00–20:00 (BST), Saturday–Thursday</li>
      </ul>
      <p>We aim to respond to all inquiries within one business day.</p>
    </div>
  )
}