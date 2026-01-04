'use client'
import Link from 'next/link'
import Image from 'next/image'
import Partners from '@/components/Public/Partners'
import Investment from '@/components/Public/Investment'
import WhoWeAre from '@/components/Public/WhoWeAre'
import ProductRange from '@/components/Public/ProductRange'
import Blog from '@/components/Public/Blog'

export default function Home() {
  return (
    <div>
      {/* ////About Blog1//// */}
      <div className="relative mb-20">
        <Image
          src="/investmentImage18.jpg"
          sizes="100vw"
          className="h-full w-full object-cover absolute z-0"
          width={0}
          height={0}
          alt="paragon"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-0" />
        <div className="flex w-full justify-center">
          <div className="customContainer relative z-10">
            <div className="flex justify-center flex-col z-20 min-h-[35vh] px-[15px]">
              <div className="text-white md:text-[50px] text-[28px] font-bold mb-[8px]">
                Our Company
              </div>
              <div className="flex items-center">
                <Link
                  href={'/'}
                  className="text-[var(--customColor)] text-[20px] mb-[3px] mr-1"
                >
                  HOME <span className="text-yellow-400">/</span>
                </Link>
                <div className="text-[var(--customColor)] text[22px]">
                  ABOUT US
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ///////Welcome2 SECTION//////////// */}
      <WhoWeAre />

      <ProductRange />

      {/* ///About Blog2/// */}
      <div
        className="flex justify-center py-[90px] relative bg-center bg-cover bg-no-repeat min-h-[500px] px-[15px]"
        style={{
          backgroundImage: "url('/investmentImage19.jpg')",
        }}
      >
        <div className="bg-[#0C243C] w-full h-full opacity-80 left-0 top-0 absolute"></div>
        <div className="customContainer">
          <div className="grid lg:grid-cols-3 gap-[50px] w-full ">
            <div className="lg:col-span-1">
              <div className="flex flex-col md:ax-w-[300px]">
                <div className="lg:text-[45px] text-[26px] text-[var(--backgroundColor)] mb-3 z-20 font-semibold">
                  Our Foundations
                </div>
                <div className="text-[var(--backgroundColor)] mb-6 z-20 w-full">
                  Built on transparency, innovation, and disciplined investment
                  principles.
                </div>
                <div className="flex z-20 items-center">
                  <div className="border-l-[6px] border-yellow-300 pl-2 text-[var(--backgroundColor)] md:text-[25px] text-[18px] leading-[30px]">
                    Smart investing begins with trust, strategy, and long-term
                    vision.
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2">
              <div className="flex flex-col items-start">
                <div className="text-[var(--backgroundColor)] mb-3 z-20 text-[20px] leading-[28px]">
                  Aquarius Dutch was established to provide investors with
                  access to global financial markets through a secure,
                  transparent, and technology-driven trading platform. Our
                  mission is to simplify investing while maintaining
                  professional standards and strong risk management.
                </div>
                <div className="text-[var(--backgroundColor)] mb-3 z-20 text-[20px] leading-[28px]">
                  We offer diversified investment opportunities across
                  cryptocurrencies, stocks, forex, ETFs, and other asset
                  classes, supported by market research, real-time data, and
                  advanced analytical tools to help investors make informed
                  decisions.
                </div>
                <div className="text-[var(--backgroundColor)] mb-5 z-20 text-[20px] leading-[28px]">
                  At Aquarius Dutch, client security and long-term value
                  creation are our priorities. Through modern infrastructure,
                  strict operational standards, and dedicated support, we aim to
                  build lasting relationships based on confidence, performance,
                  and responsible growth.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* /// PARTNERS /// */}
      <Partners />

      {/* ////WHY CHOOSE US SECTION//// */}
      <Investment />

      <Blog />
    </div>
  )
}
