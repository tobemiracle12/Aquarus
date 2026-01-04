import TradingViewWidget from '@/components/Public/TradingViewWidget'

export default function commodity() {
  return (
    <main className="bg-[var(--backgroundColor)]">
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
