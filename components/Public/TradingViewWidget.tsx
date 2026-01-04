'use client'

import { useEffect, useRef } from 'react'

interface TradingViewWidgetProps {
  symbol: string
}

export default function TradingViewWidget({
  symbol,
}: TradingViewWidgetProps): JSX.Element {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    containerRef.current.innerHTML = ''

    const script = document.createElement('script')
    script.src =
      'https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js'
    script.async = true
    script.innerHTML = JSON.stringify({
      symbol,
      width: '100%',
      height: '100%',
      locale: 'en',
      dateRange: '12M',
      colorTheme: 'light',
      isTransparent: false,
      autosize: true,
    })

    containerRef.current.appendChild(script)
  }, [symbol])

  return (
    <div className="w-full h-[220px] rounded-xl overflow-hidden bg-white">
      <div ref={containerRef} className="w-full h-full" />
    </div>
  )
}

// 'use client'

// import { useEffect, useRef } from 'react'

// interface Props {
//   symbol: string
// }

// export default function TradingViewWidget({ symbol }: Props) {
//   const container = useRef<HTMLDivElement>(null)

//   useEffect(() => {
//     if (!container.current) return

//     container.current.innerHTML = ''

//     const script = document.createElement('script')
//     script.src =
//       'https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js'
//     script.async = true
//     script.innerHTML = JSON.stringify({
//       symbol,
//       width: '100%',
//       height: '100%',
//       locale: 'en',
//       dateRange: '12M',
//       colorTheme: 'light',
//       isTransparent: false,
//       autosize: true,
//     })

//     container.current.appendChild(script)
//   }, [symbol])

//   return <div ref={container} className="h-[220px] w-full" />
// }
