import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

function Blog() {
  return (
    <div className="flex justify-center lg:py-[90px] py-[50px] bg-[var(--secondaryBackgroundColor)] px-[15px]">
      <div className="customContainer">
        <div className="grid lg:grid-cols-3 lg:gap-[47px]">
          <div className="lg:col-span-1">
            <div className="lg:h-[450px] h-[350px] relative mb-8 w-full overflow-hidden rounded-[12px]">
              <Image
                src="/investmentImage1.jpg"
                sizes="100vw"
                className="h-full w-full object-cover  z-0 top-0 left-0"
                width={0}
                height={0}
                alt="Investment"
              />
              <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-0" />
              <div className="flex flex-col bottom-10 left-0 px-[50px] z-20 absolute max-w-[350px]">
                <div className="text-[var(--backgroundColor)] lg:text-[30px] text-[23px] font-semibold mb-3 leading-[33px]">
                  Start To Invest And Earn More
                </div>
                <div className="text-[var(--backgroundColor)] mb-4 leading-[20px] text-[20px]">
                  Successful investing is built on discipline, risk management,
                  and a clear long-term strategy
                </div>
                <Link
                  href="/"
                  className="inline-block w-fit rounded-[7px] bg-[var(--customColor)] px-6 py-3 text-base font-medium text-white"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="flex flex-col w-full mb-5">
              <div className=" border-l-[6px] border-l-yellow-300 pl-2 text-[15px] lg:text-[18px] text-[var(--customColor)] font-bold lg:mb-3  leading-[18px]">
                FROM OUR BLOG
              </div>
              <div className="text-[var(--primaryTextColor)] lg:text-[40px] text-[26px] font-semibold mb-[18px]">
                Latest Aricle
              </div>
            </div>
            <div className="grid lg:grid-cols-2 gap-5">
              <div className="flex flex-col">
                <div className="flex mb-4">
                  <Image
                    src="/investmentImage4.jpg"
                    sizes="100vw"
                    className="h-[150px] w-[150px] object-cover mr-4 rounded-[7px]"
                    width={0}
                    height={0}
                    alt="Investment"
                  />
                  <div className="flex flex-col">
                    <div className="text-[var(--primaryTextColor)] lg:text-[18px] text-[16px] font-semibold md:mb-3 mb-1 lg:leading-6 leading-5">
                      Bitcoin has emerged as a leading digital asset, offering
                      investors exposure to a decentralized and borderless
                      financial system.
                    </div>
                    <div className="text-[var(--customColor)] text-[12px] md:mb-4">
                      October 31, 2025{' '}
                      <span className="text-[var(--primaryTextColor)]">/</span>{' '}
                      No Comments
                    </div>
                    <Link
                      href={'/'}
                      className="text-[var(--primaryTextColor)] text-[15px] font-bold"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
                <div className="flex">
                  <Image
                    src="/investmentImage2.jpg"
                    sizes="100vw"
                    className="h-[150px] w-[150px] object-cover mr-4 rounded-[7px]"
                    width={0}
                    height={0}
                    alt="Investment"
                  />
                  <div className="flex flex-col">
                    <div className="text-[var(--primaryTextColor)] lg:text-[18px] text-[16px] font-semibold md:mb-3 lg:leading-6 leading-5">
                      Exchange-Traded Funds (ETFs) provide investors with access
                      to a broad range of assets through a single investment.
                    </div>
                    <div className="text-[var(--customColor)] text-[12px] md:mb-4">
                      November 5, 2025{' '}
                      <span className="text-[var(--primaryTextColor)]">/</span>{' '}
                      No Comments
                    </div>
                    <Link
                      href={'/'}
                      className="text-[var(--primaryTextColor)] text-[15px] font-bold"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex mb-4">
                  <Image
                    src="/investmentImage10.jpg"
                    sizes="100vw"
                    className="h-[150px] w-[150px] object-cover mr-4 rounded-[7px]"
                    width={0}
                    height={0}
                    alt="Investment"
                  />
                  <div className="flex flex-col">
                    <div className="text-[var(--primaryTextColor)] lg:text-[18px] text-[16px] font-semibold md:mb-3 lg:leading-6 leading-5">
                      Bonds remain a cornerstone of stable investing, offering
                      predictable income and reduced volatility compared to
                      equities.
                    </div>
                    <div className="text-[var(--customColor)] text-[12px] md:mb-4">
                      December 30, 2025{' '}
                      <span className="text-[var(--primaryTextColor)]">/</span>{' '}
                      No Comments
                    </div>
                    <Link
                      href={'/'}
                      className="text-[var(--primaryTextColor)] text-[15px] font-bold"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
                <div className="flex">
                  <Image
                    src="/investmentImage3.jpg"
                    sizes="100vw"
                    className="h-[150px] w-[150px] object-cover mr-4 rounded-[7px]"
                    width={0}
                    height={0}
                    alt="Investment"
                  />
                  <div className="flex flex-col">
                    <div className="text-[var(--primaryTextColor)] lg:text-[18px] text-[16px] font-semibold md:mb-3 lg:leading-6 leading-5">
                      Successful investing is built on discipline, risk
                      management, and a clear long-term strategy.
                    </div>
                    <div className="text-[var(--customColor)] text-[12px] md:mb-4">
                      December 22, 2025{' '}
                      <span className="text-[var(--primaryTextColor)]">/</span>{' '}
                      No Comments
                    </div>
                    <Link
                      href={'/'}
                      className="text-[var(--primaryTextColor)] text-[15px] font-bold"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Blog
