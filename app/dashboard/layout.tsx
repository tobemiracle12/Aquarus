'use client'
import Navigation from '@/components/Dashboard/Navigation'
import MainHeader from '@/components/Dashboard/MainHeader'
import Response from '../../components/Messages/Response'
import { MessageStore } from '../../src/zustand/msgStore'
import '../../styles/dashboard.css'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const { message } = MessageStore()

  return (
    <>
      {message !== null && <Response />}

      <div className="bg-[var(--secondary)] min-h-[100vh] flex text-[var(--secondary-text)]">
        <Navigation />
        <div className="flex-1 w-full overflow-hidden">
          <MainHeader />
          <div className=" overflow-hidden">{children}</div>
        </div>
      </div>
    </>
  )
}
