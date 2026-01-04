'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import FaqPage from '@/components/Public/Faq'

function Faqs() {
  return (
    <div>
      {/*//// Faq Section 1 ////*/}
      <div className="relative mb-10">
        <Image
          src="/investmentimage21.jpg"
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
              <div className="text-white md:text-[55px] text-[28px] font-bold mb-[8px]">
                Frequently Asked
              </div>
              <div className="flex items-center">
                <Link
                  href={'/'}
                  className="text-[var(--customColor)] text-[20px] mb-[3px] mr-1"
                >
                  HOME <span className="text-yellow-400">/</span>
                </Link>
                <div className="text-[var(--customColor)] text-[20px]">FAQ</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FaqPage />
    </div>
  )
}

export default Faqs
