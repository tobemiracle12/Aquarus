'use client'

import { useEffect, useRef } from 'react'

export default function TradingViewCryptoTable(): JSX.Element {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    containerRef.current.innerHTML = ''

    const script = document.createElement('script')
    script.src =
      'https://s3.tradingview.com/external-embedding/embed-widget-screener.js'
    script.async = true
    script.innerHTML = JSON.stringify({
      width: '100%',
      height: 500,
      defaultColumn: 'overview',
      screener_type: 'crypto_mkt',
      displayCurrency: 'USD',
      locale: 'en',
      colorTheme: 'light',
      isTransparent: false,
    })

    containerRef.current.appendChild(script)
  }, [])

  return (
    <div className="w-full rounded-xl overflow-hidden border border-gray-200 bg-white">
      <div ref={containerRef} />
    </div>
  )
}
