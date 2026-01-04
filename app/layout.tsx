'use client'
import localFont from 'next/font/local'
import './globals.css'
import '/public/styles/editor.css'
// import '../styles/public.css'
// import '../styles/admin.css'
import { ThemeProvider } from '../context/ThemeContext'
import 'bootstrap-icons/font/bootstrap-icons.css'
import React from 'react'
import { useEffect, useState } from 'react'
// import Script from 'next/script'
import { NavStore } from '../src/zustand/msgStore'

const gambetta = localFont({
  src: [
    {
      path: '../public/fonts/gambetta/Gambetta-Light.otf',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../public/fonts/gambetta/Gambetta-Regular.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/gambetta/Gambetta-Italic.otf',
      weight: '400',
      style: 'italic',
    },
    {
      path: '../public/fonts/gambetta/Gambetta-Medium.otf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../public/fonts/gambetta/Gambetta-Bold.otf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-gambetta',
})

const satoshi = localFont({
  src: [
    {
      path: '../public/fonts/satoshi/Satoshi-Light.otf',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../public/fonts/satoshi/Satoshi-Regular.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/satoshi/Satoshi-Medium.otf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../public/fonts/satoshi/Satoshi-Bold.otf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-satoshi',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [isMounted, setIsMounted] = useState(false)
  const { setPat } = NavStore()

  useEffect(() => {
    setIsMounted(true)
    setPat('https://aquariusdutch.online/aquarius/api')
  }, [])

  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        <title>
          Welcome to New Energy Holdings Limited – Pioneering Infrastructure &
          Clean Energy
        </title>

        <meta
          name="description"
          content="Explore the early journey of New Energy Holdings (formerly Iris Energy), where infrastructure, renewable energy, and digital assets converge to shape next-generation data centers."
        />

        <link rel="canonical" href="https://newenergyholdingsltd.com" />

        <link rel="icon" href="/favicon.ico" />

        <meta
          property="og:title"
          content="Welcome to New Energy Holdings Limited – Pioneering Infrastructure & Clean Energy"
        />
        <meta
          property="og:description"
          content="How Dan and Will leveraged renewable energy and digital innovation to build next-gen data centers."
        />
        <meta
          property="og:image"
          content="https://newenergyholdingsltd.com/Logo.png"
        />
        <meta property="og:url" content="https://newenergyholdingsltd.com/" />
        <meta property="og:type" content="website" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Welcome to New Energy Holdings Limited – Pioneering Infrastructure & Clean Energy"
        />
        <meta
          name="twitter:description"
          content="Learn how New Energy Holdings is transforming energy and infrastructure with digital innovation."
        />
        <meta
          name="twitter:image"
          content="https://newenergyholdingsltd.com/Logo.png"
        />

        <meta name="application-name" content="New Energy Holdings Limited" />
        <meta name="theme-color" content="#0a0a0a" />
      </head>
      <body
        className={`${satoshi.variable} ${gambetta.variable} font-satoshi antialiased `}
      >
        {/* <Script id="smartsupp-init" strategy="afterInteractive">
          {`
                  var _smartsupp = _smartsupp || {};
                  _smartsupp.key = '4c6b1e8f2e5ac298684a2b4d04e9a3daae8bba4a';
                  window.smartsupp||(function(d) {
                    var s,c,o=smartsupp=function(){ o._.push(arguments)};o._=[];
                    s=d.getElementsByTagName('script')[0];c=d.createElement('script');
                    c.type='text/javascript';c.charset='utf-8';c.async=true;
                    c.src='https://www.smartsuppchat.com/loader.js?';s.parentNode.insertBefore(c,s);
                  })(document);
                `}
        </Script> */}
        <ThemeProvider>{isMounted && children}</ThemeProvider>
      </body>
    </html>
  )
}
