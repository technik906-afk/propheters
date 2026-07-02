import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'The Propheters | Architects of Chaos',
  description: 'Metalcore band',
  icons: {
    icon: '/images/propheters_logo.jpg',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="dark">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;700&family=JetBrains+Mono:wght@500&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body className="bg-background text-on-surface font-body-md overflow-x-hidden">
        <div className="grain-overlay" />
        {children}
      </body>
    </html>
  )
}
