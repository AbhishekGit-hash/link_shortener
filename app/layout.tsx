import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ClerkProvider,
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from '@clerk/nextjs'
import { Link2 } from 'lucide-react'
import { Geist, Geist_Mono } from 'next/font/google'
import Script from 'next/script'
import { Suspense } from 'react'
import { Button, buttonVariants } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Linknest — A little link that goes a long way',
  description:
    'Turn long URLs into clean links that are easy to share and simple to manage with Linknest.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <Script id="theme-init" strategy="beforeInteractive">
          {`if (localStorage.getItem('linknest-theme') === 'dark') document.documentElement.classList.add('dark')`}
        </Script>
        <ClerkProvider>
          <header
            id="top"
            className="border-b border-border/70 bg-background"
          >
            <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-5 px-6 sm:px-8">
              <Link
                href="/"
                aria-label="Linknest home"
                className="flex shrink-0 items-center gap-2.5"
              >
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Link2 aria-hidden="true" className="size-4.5" />
                </span>
                <span className="text-lg font-semibold tracking-tight text-foreground">
                  Linknest
                </span>
              </Link>
              <nav
                aria-label="Main navigation"
                className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex"
              >
                <a className="transition-colors hover:text-foreground" href="#features">
                  Features
                </a>
                <a
                  className="transition-colors hover:text-foreground"
                  href="#how-it-works"
                >
                  How it works
                </a>
              </nav>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <Suspense fallback={<div className="h-9 w-28" aria-hidden="true" />}>
                  <Show when="signed-out">
                    <SignInButton mode="modal">
                      <Button variant="ghost" size="sm">
                        Log in
                      </Button>
                    </SignInButton>
                    <SignUpButton mode="modal">
                      <Button size="sm" className="rounded-full px-4">
                        Get started
                      </Button>
                    </SignUpButton>
                  </Show>
                  <Show when="signed-in">
                    <Link
                      href="/dashboard"
                      className={buttonVariants({
                        variant: 'ghost',
                        size: 'sm',
                      })}
                    >
                      Dashboard
                    </Link>
                    <UserButton />
                  </Show>
                </Suspense>
              </div>
            </div>
          </header>
          {children}
        </ClerkProvider>
      </body>
    </html>
  )
}