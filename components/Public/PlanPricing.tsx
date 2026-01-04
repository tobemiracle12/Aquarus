import React from 'react'
import Link from 'next/link'
import PlanStore from '@/src/zustand/team/Plan'

function PlanPricing() {
  const { planResults } = PlanStore()

  return (
    <div className="flex justify-center lg:py-[90px] py-[40px] bg-[var(--backgroundColor)] px-[15px]">
      <div className="customContainer">
        <div className="flex flex-col items-center">
          <div className="flex flex-col text-center max-w-[750px] mb-8">
            <div className="lg:text-[30px] text-[15px] text-[var(--customColor)] mb-[24px]">
              PRICING PACKAGE
            </div>
            <div className="lg:text-[38px] text-[26px] text-[var(--SecondaryTextColor)] lg:mb-[20px] mb-5 font-bold leading-7">
              Choose the best plan that fit for you
            </div>
            <div className="text-[secondaryTextColor] text-center text-[20px]">
              Our investment plans are designed to suit every investor — from
              beginners to high-volume traders — offering flexible returns,
              transparent terms, and secure capital management backed by
              professional market strategies.
            </div>
          </div>

          <div className="grid md:grid-cols-3 w-full gap-5">
            {planResults.map((item, index) => (
              <div
                key={index}
                className="flex flex-col rounded shadow-lg py-[25px] px-[20px]"
              >
                <div className="flex flex-col py-[30px] items-center bg-gray-500 rounded-lg w-full mb-3">
                  <div className="text leading-[40px] mb-7 text-center px-[20px]">
                    <div className="text-[var(--backgroundColor)] text-[35px] font-semibold">
                      {item.planName}
                    </div>
                    <div className="text-[25px] text-white">
                      {item.planPercentage}%{' '}
                      <span className="text-white text-base">daily</span>
                    </div>
                    <div className="text-[var(--backgroundColor)] text-[25px]">
                      For {item.planDuration} Days
                    </div>
                  </div>

                  <div className="flex flex-col mb-7 leading-7">
                    <div className="text-[var(--backgroundColor)] text-[47px] font-bold mb-6">
                      ${item.planMinimum}
                      <span className="text-sm">Min</span>
                    </div>
                    <div className="text-[var(--backgroundColor)] text-[40px] font-bold">
                      ${item.planMaximum === 0 ? 'UNLIMITED' : item.planMaximum}
                      <span className="text-sm">Max</span>
                    </div>
                  </div>
                  <Link
                    className="text-[20px] text-white bg-[var(--customColor)] rounded py-[10px] px-[30px]"
                    href={'/'}
                  >
                    Choose Plan
                  </Link>
                </div>
                <div className="flex flex-col px-[10px]">
                  <div className="text-[var(--secondaryTextColor)] text-[22px] mb-2 font-semibold">
                    Benefit :
                  </div>
                  <div className="flex items-center">
                    <i className="bi bi-check text-[25px] mr-2"></i>
                    <div className="text-[var(--secondaryTextColor)]">
                      Capital protection with low-risk strategies
                    </div>
                  </div>
                  <div className="flex items-center">
                    <i className="bi bi-check text-[25px] mr-2"></i>
                    <div className="text-[var(--secondaryTextColor)]">
                      Daily profit accrual monitoring
                    </div>
                  </div>
                  <div className="flex items-center">
                    <i className="bi bi-check text-[25px] mr-2"></i>
                    <div className="text-[var(--secondaryTextColor)]">
                      Access to major global markets
                    </div>
                  </div>
                  <div className="flex items-center">
                    <i className="bi bi-check text-[25px] mr-2"></i>
                    <div className="text-[var(--secondaryTextColor)]">
                      Standard customer suppor
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlanPricing
