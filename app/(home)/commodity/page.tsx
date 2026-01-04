import TradingViewCryptoWidget from '@/components/Public/TradingViewCryptoWidget'
import TradingViewWidget from '@/components/Public/TradingViewWidget'
import WidgetTicker from '@/components/Public/WidgetTicker'

export default function commodity() {
  return (
    <main className="bg-[var(--backgroundColor)]">
      {/* HERO */}
      <section className="relative h-[70vh] min-h-[420px] w-full overflow-hidden flex items-center justify-center px-4">
        {/* 🎥 Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/TradingViewHero.webm" type="video/webm" />
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Content */}
        <div className="relative z-10 max-w-3xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Commodities & ETFs
          </h1>
          <p className="mt-4 text-lg text-gray-200">
            Track global commodities and top exchange-traded funds with
            real-time market insights powered by TradingView.
          </p>
        </div>
      </section>

      <WidgetTicker />

      {/* COMMODITIES */}
      <section className="py-16 px-4 flex justify-center">
        <div className="customContainer w-full">
          <h2 className="text-3xl font-semibold text-[var(--primaryTextColor)]">
            Cryptocurrency Market
          </h2>
          <p className="mt-2 text-[var(--secondaryTextColor)] max-w-3xl mb-5">
            Live cryptocurrency prices, market capitalization, volume, and
            performance data powered by TradingView.
          </p>
          <TradingViewCryptoWidget />
        </div>
      </section>

      {/* ETFs */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold text-[var(--primaryTextColor)]">
            Exchange-Traded Funds (ETFs)
          </h2>
          <p className="mt-2 text-[var(--secondaryTextColor)] max-w-3xl">
            Monitor top-performing ETFs that track major indices and sectors
            across global markets.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <TradingViewWidget symbol="AMEX:SPY" />
            <TradingViewWidget symbol="NASDAQ:QQQ" />
            <TradingViewWidget symbol="AMEX:DIA" />
            <TradingViewWidget symbol="AMEX:IWM" />
          </div>
        </div>
      </section>
    </main>
  )
}
