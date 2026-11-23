'use client'

import { usePathname } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function Template({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  // La home (site vitrine) et les pages d'auth embarquent leur propre chrome.
  const standaloneRoutes = ['/', '/signin', '/register', '/forgot-password', '/reset-password', '/signup']
  const hideLayout = standaloneRoutes.includes(pathname)

  if (hideLayout) {
    return <>{children}</>
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen">
        {children}
      </div>
      <Footer />
    </>
  )
}