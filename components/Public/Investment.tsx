import React from 'react'
import Image from 'next/image'

function Investment() {
  return (
    <div className="flex justify-center lg:py-[50px] bg-[var(--backgroundColor)] mb-12 px-[15px]">
      <div className="customContainer">
        <div className="grid lg:grid-cols-3 lg:gap-[50px] gap-10">
          <div className="lg:col-span-1">
            <div className="lg:h-[550px] h-[450px]">
              <Image
                src="/investmentImage9.jpg"
                sizes="100vw"
                className="h-full  w-full object-cover"
                width={0}
                height={0}
                alt="Investment"
              />
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="flex flex-col items-start">
              <div className="flex mb-2">
                <div className=" border-l-[6px] border-l-yellow-300 pl-2 text-[15px] lg:text-[18px] text-[var(--customColor)] font-bold mb-4 leading-[18px]">
                  WHY CHOOSE US
                </div>
              </div>
              <div className="lg:text-[50px] text-[26px] text-[var(--primaryTextColor)] font-semibold lg:leading-[50px] leading-8 mb-[30px]">
                An investment that takes you to great heights
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-6 text-[20px] leading-[25px]">
                Aquarius Dutch is a global investment and trading platform built
                to help investors grow their capital through disciplined
                strategies, advanced technology, and a commitment to
                transparency, security, and long-term value.
              </div>
              <div className="flex items-start gap-4 mb-4">
                <div className="flex h-[48px] min-w-[48px] items-center justify-center rounded bg-[var(--customColor)] text-white shadow-md">
                  <i className="bi bi-check text-3xl"></i>
                </div>
                <div className="flex flex-col">
                  <h3 className="text-2xl font-semibold text-[var(--primaryTextColor)] mb-2">
                    Trusted by Investors
                  </h3>
                  <p className="text-[var(--secondaryTextColor)] text-[20px] leading-[25px]">
                    Thousands of investors worldwide rely on Aquarius Dutch for
                    consistent performance, clear investment terms, and a
                    platform designed to protect capital while pursuing
                    sustainable growth across global markets.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 mb-4">
                <div className="flex h-[48px] min-w-[48px] items-center justify-center rounded bg-[var(--customColor)] text-white shadow-md">
                  <i className="bi bi-check text-3xl"></i>
                </div>
                <div className="flex flex-col">
                  <h3 className="text-2xl font-semibold text-[var(--primaryTextColor)] mb-2">
                    Invest With Confidence
                  </h3>
                  <p className="text-[var(--secondaryTextColor)] leading-[25px] text-[20px]">
                    Our investment approach combines market analysis, risk
                    management, and diversified asset exposure, allowing clients
                    to invest with clarity and confidence in both stable and
                    volatile market conditions.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-[48px] min-w-[48px] items-center justify-center rounded bg-[var(--customColor)] text-white shadow-md">
                  <i className="bi bi-check text-3xl"></i>
                </div>
                <div className="flex flex-col">
                  <h3 className="text-2xl font-semibold text-[var(--primaryTextColor)] mb-2">
                    Secure Platform
                  </h3>
                  <p className="text-[var(--secondaryTextColor)] leading-[25px] text-[20px]">
                    We utilize modern security infrastructure, encrypted
                    transactions, and strict data protection standards to ensure
                    every investment and user account remains safe, private, and
                    fully protected at all times.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Investment
