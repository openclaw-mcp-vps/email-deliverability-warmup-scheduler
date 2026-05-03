import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WarmupFlow — Automated Email Warmup Sequences',
  description: 'Gradually increase sending volume to warm up new domains and IPs before cold outreach campaigns. Protect your sender reputation automatically.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b49afe5c-f02a-485b-99c5-e571a0821010"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
