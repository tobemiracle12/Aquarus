'use client'
import Link from 'next/link'
import Image from 'next/image'

export default function WhoWeAre() {
  return (
    <div>
      {/* ///////Who We Are SECTION//////////// */}
      <div className="flex justify-center bg-[var(--backgroundColor)] px-[15px]">
        <div className="customContainer">
          <div className="grid md:grid-cols-2 items-center">
            <div className="flex flex-col items-start">
              <div className="border-l-[6px] border-l-yellow-300 pl-2 text-[15px] lg:text-[18px] text-[var(--customColor)] font-bold mb-4 leading-[18px]">
                WHO WE ARE
              </div>

              <div className="flex font-semibold mb-3 lg:text-[40px] text-[26px]">
                <div className="text-[var(--primaryTextColor)] mr-2">
                  What is{' '}
                  <span className="text-[var(--customColor)]">
                    Aquarius Dutch
                  </span>{' '}
                  ?
                </div>
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-6 max-w-[450px] text-[20px]">
                Aquarius Dutch is a global investment and trading company
                dedicated to providing secure, transparent, and innovative
                access to the world’s financial markets. We empower individuals
                and institutions to trade confidently across commodities,
                exchange-traded funds (ETFs), cryptocurrencies, and other
                diversified asset classes using advanced technology and
                real-time market data
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-6 max-w-[450px] text-[20px]">
                Our mission is to simplify investing while delivering reliable
                execution, competitive pricing, and a seamless trading
                experience—helping our clients make informed decisions and grow
                with confidence in today’s fast-moving global markets.
              </div>
            </div>
            <Image
              src="/investmentImage8.png"
              sizes="100vw"
              className="h-full w-full object-contain"
              width={0}
              height={0}
              alt="real"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
