import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Nam - Backend Developer .NET & Next.js',
  description: 'Portfolio của Nam - Lập trình viên Backend .NET, Web API, Next.js. Chuyên xây dựng các hệ thống backend mạnh mẽ.',
  generator: 'v0.app',
  keywords: ['Backend Developer', '.NET', 'Web API', 'Next.js', 'Portfolio', 'Developer'],
  openGraph: {
    title: 'Nam - Backend Developer .NET & Next.js',
    description: 'Backend Developer chuyên sâu .NET 8, Web API, Clean Architecture và Next.js Fullstack',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
