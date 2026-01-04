'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import PlanPricing from '@/components/Public/PlanPricing'
import Faq from '@/components/Public/Faq'

function investment() {
  return (
    <div>
      {/* ///Investment Blog1/// */}
      <div className="relative">
        <Image
          src="/investmentImage5.jpg"
          sizes="100vw"
          className="h-full w-full object-cover absolute z-0"
          width={0}
          height={0}
          alt="paragon"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-0" />
        <div className="flex w-full justify-center">
          <div className="customContainer relative z-10">
            <div className="flex flex-col z-20 min-h-[45vh] justify-center px-[15px]">
              <div className="text-white  md:text-[55px] text-[28px] font-bold mb-[8px]">
                Pricing Plan
              </div>
              <div className="flex items-center">
                <Link
                  href={'/'}
                  className="text-[var(--customColor)] text-[20px] mb-[3px] mr-1"
                >
                  HOME <span className="text-yellow-400">/</span>
                </Link>
                <div className="text-[var(--customColor)] text[20px]">
                  PRICING
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <PlanPricing />

      {/* ///Investment Blog2/// */}
      <div
        className="flex justify-center items-center relative bg-center bg-cover bg-no-repeat lg:min-h-[600px] min-h-[550px] px-[15px]"
        style={{
          backgroundImage: "url('/investmentImage5.jpg')",
        }}
      >
        <div className="bg-[#0C243C] w-full h-full opacity-80 left-0 top-0 absolute"></div>
        <div className="customContainer relative">
          <div className="lg:flex gap-[70px] w-full ">
            <div className="lg:text-[45px] text-[26px] text-[var(--backgroundColor)] z-20 font-semibold lg:leading-[50px] leading-7 w-[500px] mb-6">
              Investments that will make you grow
            </div>
            <div className="flex flex-col flex-1">
              <div className="text-[var(--backgroundColor)] mb-3 z-20 text-[20px]">
                Aquarius Dutch provides a structured approach to investing by
                combining advanced trading technology with disciplined market
                strategies. Our platform is designed to help investors identify
                opportunities across global markets while maintaining a strong
                focus on risk management and capital protection.
              </div>
              <div className="text-[var(--backgroundColor)] mb-50 z-20 text-[20px]">
                Whether you are a new investor or an experienced trader, we
                offer transparent investment options, real-time market access,
                and professional support to help you build sustainable growth
                over time and adapt confidently to changing market conditions.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex py-[100px] justify-center bg-[var(--backgroundColor)]">
        <div className="customContainer">
          <div className="grid md:grid-cols-3 md:gap-5 gap-3 w-full -mt-[220px] z-20 relative px-[15px]">
            <div className="flex flex-col shadow-2xl py-[30px] px-[35px] w-full items-center bg-white rounded-[10px]">
              <i className="bi bi-chat-right-text text-[var(--customColor)] mb-3 text-[40px]"></i>
              <div className="text-[25px] text-[var(--primaryTextColor)] font-bold mb-4">
                Consultation
              </div>
              <div className="text-[var(--secondaryTextColor)] hover:text-[var(--customColor)] mb-4">
                Amet est imperdiet commodo ante placerat. Urna aenean
                ullamcorper sagittis.
              </div>
              <Link
                className="text-[15px] text-[var(--primaryTextColor)]  underline font-semibold  cursor-pointer"
                href={'/'}
              >
                CHAT US
              </Link>
            </div>
            <div className="flex flex-col shadow-2xl py-[30px] px-[35px] w-full items-center bg-white rounded-[10px]">
              <i className="bi bi-envelope-paper-fill text-[var(--customColor)] mb-3 text-[40px]"></i>
              <div className="text-[25px] text-[var(--primaryTextColor)] font-bold mb-4">
                Ticket Support
              </div>
              <div className="text-[var(--secondaryTextColor)] hover:text-[var(--customColor)] mb-4">
                Amet est imperdiet commodo ante placerat. Urna aenean
                ullamcorper sagittis.
              </div>
              <Link
                className="text-[15px] text-[var(--primaryTextColor)]  underline font-semibold  cursor-pointer"
                href={'/'}
              >
                SEND TICKET
              </Link>
            </div>
            <div className="flex flex-col shadow-2xl py-[30px] px-[35px] w-full items-center bg-white rounded-[10px]">
              <i className="bi bi-telephone-fill text-[var(--customColor)] mb-3 text-[40px]"></i>
              <div className="text-[25px] text-[var(--primaryTextColor)] font-bold mb-4">
                Contact Us
              </div>
              <div className="text-[var(--secondaryTextColor)] hover:text-[var(--customColor)] mb-4">
                Amet est imperdiet commodo ante placerat. Urna aenean
                ullamcorper sagittis.
              </div>
              <Link
                className="text-[15px] text-[var(--primaryTextColor)]  underline font-semibold  cursor-pointer"
                href={'/'}
              >
                CALL NOW
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Faq />
    </div>
  )
}

export default investment
