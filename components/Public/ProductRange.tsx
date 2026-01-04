'use client'

export default function ProductRange() {
  return (
    <div>
      {/* ///////Product Range SECTION//////////// */}
      <div className="flex justify-center bg-[var(--backgroundColor)]  mb-6 px-[15px]">
        <div className="customContainer">
          <div className="grid lg:grid-cols-4 md:grid-cols-2  gap-5 pb-5">
            <div className="flex flex-col rounded-[10px] py-8 px-7 shadow-lg">
              <i className="text-yellow-400 bi bi-globe2 mb-3 text-[37px] font-bold"></i>
              <div className="text-[23px] text-[var(--primaryTextColor)] font-semibold mb-4 max-w-[150px] leading-6">
                Wide Market Access
              </div>
              <div className="text-[18px] text-[var(--primaryTextColor)]/70 leading-6">
                Trade across global markets including commodities, ETFs,
                cryptocurrencies, and indices—all from a single, powerful
                platform.
              </div>
            </div>
            <div className="flex flex-col rounded-[10px] py-8 px-7 shadow-lg">
              <i className="text-[var(--customColor)] bi bi-search-heart mb-3 text-[42px]"></i>
              <div className="text-[23px] text-[var(--primaryTextColor)] font-semibold mb-4 max-w-[150px] leading-6">
                Transparent & Competitive Pricing
              </div>
              <div className="text-[18px] text-[var(--primaryTextColor)]/70 leading-6">
                Enjoy clear pricing with no hidden fees. We provide real-time
                spreads and fair execution you can trust at every trade.
              </div>
            </div>
            <div className="flex flex-col rounded-[10px] py-8 px-7 shadow-lg">
              <i className="text-[var(--customColor)] bi bi-file-bar-graph mb-3 text-[37px]"></i>
              <div className="text-[23px] text-[var(--primaryTextColor)] font-semibold mb-4 max-w-[150px] leading-6">
                Advanced Trading Tools
              </div>
              <div className="text-[18px] text-[var(--primaryTextColor)]/70 leading-6">
                Leverage cutting-edge analytics, live charts, and
                professional-grade tools designed to help you make informed
                decisions.
              </div>
            </div>
            <div className="flex flex-col rounded-[10px] py-8 px-7 shadow-lg">
              <i className="text-[var(--customColor)] bi bi-headset mb-3 text-[37px]"></i>
              <div className="text-[23px] text-[var(--primaryTextColor)] font-semibold mb-4 max-w-[150px] leading-6">
                Expert Client Support
              </div>
              <div className="text-[18px] text-[var(--primaryTextColor)]/70 leading-6">
                Our dedicated support team is available around the clock to
                assist you with trading, account management, and technical
                needs.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
