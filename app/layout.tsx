
import './globals.css'
import { Providers } from './providers'
import type { ReactNode } from 'react'

export const metadata = {
  title: 'PredictBase',
  description: 'Navigate and profit from the Base prediction market landscape',
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
