import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Réalité Augmentée - Râpé',
  description: 'Expérience interactive de fromage râpé en 3D',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
