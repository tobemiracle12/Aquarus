'use client'
import { useEffect, useRef } from 'react'

export default function TradingViewTickerTape(): JSX.Element {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    containerRef.current.innerHTML = ''

    const script = document.createElement('script')
    script.src =
      'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js'
    script.async = true
    script.innerHTML = JSON.stringify({
      symbols: [
        { proName: 'NASDAQ:AAPL', title: 'Apple' },
        { proName: 'NASDAQ:MSFT', title: 'Microsoft' },
        { proName: 'NASDAQ:GOOGL', title: 'Google' },
        { proName: 'NASDAQ:AMZN', title: 'Amazon' },
        { proName: 'NASDAQ:TSLA', title: 'Tesla' },
        { proName: 'AMEX:SPY', title: 'S&P 500 ETF' },
        { proName: 'COMEX:GC1!', title: 'Gold' },
        { proName: 'NYMEX:CL1!', title: 'Crude Oil' },
        { proName: 'FX:EURUSD', title: 'EUR/USD' },
      ],
      showSymbolLogo: true,
      isTransparent: false,
      displayMode: 'adaptive',
      colorTheme: 'light',
      locale: 'en',
    })

    containerRef.current.appendChild(script)
  }, [])

  return (
    <div className="w-full border-b border-gray-200">
      <div ref={containerRef} />
    </div>
  )
}
