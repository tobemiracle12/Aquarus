import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'

function Partners() {
  return (
    <div className="flex justify-center bg-[var(--backgroundColor)] relative py-[50px] mt-[70px]">
      <Image
        src="/investmentImage15.jpg"
        sizes="100vw"
        className="h-full w-full object-cover absolute z-0 top-0"
        width={0}
        height={0}
        alt="investment"
      />

      <div className="customContainer">
        <div className="flex justify-center">
          <div className="flex flex-col relative max-w-[650px] ">
            <div className="text-[var(--primaryTextColor)] lg:text-[40px] text-[20px] font-semibold lg:leading-[50px] leading-8 z-20 mb-4 text-center">
              <span className="text-[var(--customColor)]"> Aquarius Dutch</span>{' '}
              is trusted by 6+ million users in 150+ countries
            </div>
            <div className="text-[var(--secondaryTextColor)] lg:text-[20px] text-[14px] mb-12 text-center">
              With a strong global presence and a commitment to transparency,
              Aquarius Dutch delivers secure access to international financial
              markets through advanced trading technology, real-time data, and
              reliable execution.
            </div>
          </div>
        </div>
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop
          speed={700}
          spaceBetween={10}
          breakpoints={{
            0: {
              slidesPerView: 2, // 📱 Mobile
            },
            640: {
              slidesPerView: 2, // 📱 Small screens
            },
            1024: {
              slidesPerView: 3, // 💻 Large screens
            },
          }}
          className="w-full"
        >
          <SwiperSlide className="flex justify-center">
            <Link href="/" className="w-full flex justify-center items-center">
              <Image
                src="/investmentImage11.jpg"
                sizes="100vw"
                className="h-auto w-[170px]"
                width={0}
                height={0}
                alt="real"
              />
            </Link>
          </SwiperSlide>
          <SwiperSlide className="flex justify-center">
            <Link href="/" className="w-full">
              <Image
                src="/investmentImage12.jpg"
                sizes="100vw"
                className="h-auto w-[170px]"
                width={0}
                height={0}
                alt="real"
              />
            </Link>
          </SwiperSlide>
          <SwiperSlide className="flex justify-center">
            <Link href="/" className="w-full">
              <Image
                src="/investmentImage13.jpg"
                sizes="100vw"
                className="h-auto w-[170px]"
                width={0}
                height={0}
                alt="real"
              />
            </Link>
          </SwiperSlide>
          <SwiperSlide className="flex justify-center">
            <Link href="/" className="w-full">
              <Image
                src="/investmentImage14.jpg"
                sizes="100vw"
                className="h-auto w-[170px]"
                width={0}
                height={0}
                alt="real"
              />
            </Link>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  )
}

export default Partners
