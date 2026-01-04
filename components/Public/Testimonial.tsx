import React from 'react'
import Image from 'next/image'

function Testimonial() {
  return (
    <div className="flex justify-center lg:py-[90px] py-[50px] bg-[var(--backgroundColor)] px-[15px]">
      <div className="customContainer">
        <div className="flex flex-col items-center">
          <div className="flex flex-col text-center max-w-[500px]">
            <div className="text-[var(--customColor)] lg:text-[25px] text-[15px] mb-2">
              TESTIMONIALS
            </div>
            <div className="lg:text-[40px] text-[26px] text-[var(--primaryTextColor)] mb-2 font-bold">
              What Our Investors Say
            </div>
            <div className="text-[20px] text-[var(--secondaryTextColor)] lg:mb-18 mb-10 leading-[25px]">
              Real experiences from clients who trust Aquarius Dutch to manage
              and grow their investments across global markets..
            </div>
          </div>
          <div className="grid md:grid-cols-3 w-full gap-7">
            <div className="flex flex-col items-start py-7 px-6 bg-[var(--secondaryBackgroundColor)]">
              <div className="flex mb-7">
                <Image
                  src="/investmentImage7.jpg"
                  sizes="100vw"
                  className="h-[70px] w-[70px] object-cover rounded-full mr-5"
                  width={0}
                  height={0}
                  alt="real"
                />
                <div className="flex flex-col">
                  <div className="text-[var(--primaryTextColor)] hover:text-[var(--customColor)] font-bold text-[20px]">
                    Michael Turner
                  </div>
                  <div className="text-[15px] text-[var(--secondaryTextColor)] font-semibold">
                    Private Investor
                  </div>
                  <div className="flex text-[15px] font-bold">
                    <i className="bi bi-star text-[var(--customColor)] mr-1"></i>
                    <i className="bi bi-star text-[var(--customColor)]  mr-1"></i>
                    <i className="bi bi-star text-[var(--customColor)]  mr-1"></i>
                    <i className="bi bi-star text-[var(--customColor)]  mr-1"></i>
                    <i className="bi bi-star text-[var(--customColor)]  mr-1"></i>
                  </div>
                </div>
              </div>
              <i className="bi bi-quote mb-2 text-[var(--secondaryTextColor)]/50"></i>
              <div className="text-[var(--secondaryTextColor)] mb-1 text-[20px] leading-[25px]">
                Aquarius Dutch provides a seamless investment experience. The
                platform is easy to use, transparent, and backed by excellent
                customer support. I feel confident knowing my portfolio is
                managed with professionalism and care.
              </div>
              <i className="bi bi-quote"></i>
            </div>
            <div className="flex flex-col items-start shadow py-7 px-6 bg-[var(--secondaryBackgroundColor)]">
              <div className="flex mb-7">
                <Image
                  src="/testiImage2.jpg"
                  sizes="100vw"
                  className="h-[70px] w-[70px] object-cover rounded-full mr-5"
                  width={0}
                  height={0}
                  alt="real"
                />
                <div className="flex flex-col">
                  <div className="text-[var(--primaryTextColor)] hover:text-[var(--customColor)] font-bold text-[20px]">
                    Sophia Martinez
                  </div>
                  <div className="text-[15px] text-[var(--secondaryTextColor)] font-semibold">
                    Financial Consultant
                  </div>
                  <div className="flex text-[15px] font-bold">
                    <i className="bi bi-star text-[var(--customColor)] mr-1"></i>
                    <i className="bi bi-star text-[var(--customColor)]  mr-1"></i>
                    <i className="bi bi-star text-[var(--customColor)]  mr-1"></i>
                    <i className="bi bi-star text-[var(--customColor)]  mr-1"></i>
                    <i className="bi bi-star text-[var(--customColor)]  mr-1"></i>
                  </div>
                </div>
              </div>
              <i className="bi bi-quote mb-2 text-[var(--secondaryTextColor)]/50"></i>
              <div className="text-[var(--secondaryTextColor)] mb-1 text-[20px] leading-[25px]">
                What sets Aquarius Dutch apart is their commitment to risk
                management and clear communication. The insights and tools
                available make it easier to make informed decisions in both
                stable and volatile market conditions.
              </div>
              <i className="bi bi-quote"></i>
            </div>
            <div className="flex flex-col items-start shadow py-7 px-6 bg-[var(--secondaryBackgroundColor)]">
              <div className="flex mb-7">
                <Image
                  src="/testiImage3.jpg"
                  sizes="100vw"
                  className="h-[70px] w-[70px] object-cover rounded-full mr-5"
                  width={0}
                  height={0}
                  alt="real"
                />
                <div className="flex flex-col">
                  <div className="text-[var(--primaryTextColor)] hover:text-[var(--customColor)] font-bold text-[20px]">
                    Daniel Rook
                  </div>
                  <div className="text-[15px] text-[var(--secondaryTextColor)] font-semibold">
                    Long-Term Investor
                  </div>
                  <div className="flex text-[15px] font-bold">
                    <i className="bi bi-star text-[var(--customColor)] mr-1"></i>
                    <i className="bi bi-star text-[var(--customColor)]  mr-1"></i>
                    <i className="bi bi-star text-[var(--customColor)]  mr-1"></i>
                    <i className="bi bi-star text-[var(--customColor)]  mr-1"></i>
                    <i className="bi bi-star text-[var(--customColor)]  mr-1"></i>
                  </div>
                </div>
              </div>
              <i className="bi bi-quote mb-2 text-[var(--secondaryTextColor)]/50"></i>
              <div className="text-[var(--secondaryTextColor)] mb-1 text-[20px] leading-[25px]">
                I’ve been investing with Aquarius Dutch for some time now, and
                the consistency and transparency of the platform have been
                impressive. It’s a reliable choice for anyone looking to grow
                wealth responsibly.
              </div>
              <i className="bi bi-quote"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Testimonial
