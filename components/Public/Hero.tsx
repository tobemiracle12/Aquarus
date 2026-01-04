'use client'
import Link from 'next/link'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import AboutStore from '@/src/zustand/team/About'
import { NavStore } from '@/src/zustand/msgStore'
import { useEffect, useState } from 'react'
import { About } from '@/src/interface/team/interface'

export default function Hero() {
  const { aboutResults } = AboutStore()
  const { pat } = NavStore()
  const [abouts, setAbouts] = useState<About[]>([])
  useEffect(() => {
    const arr = aboutResults.filter((item) => item.aboutType === 'hero')
    setAbouts(arr)
  }, [aboutResults])

  return (
    <section className=" flex relative w-full mb-8">
      {abouts.length > 0 && (
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          spaceBetween={0}
          slidesPerView={1}
          speed={1500}
          loop={true}
          className="w-full transition-transform duration-1000 ease-in-out"
        >
          {abouts.map((item, index) => (
            <SwiperSlide key={index} className="relative h-[100vh]">
              <Image
                src={`${pat}/uploads/${item.banner}`}
                sizes="100vw"
                className="h-full w-full object-cover absolute z-0"
                width={0}
                height={0}
                alt="paragon"
              />
              <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-0" />
              <div className="flex w-full h-full items-center justify-center">
                <div className="customContainer relative z-10">
                  <div className="flex flex-col z-20 items-start justify-center  px-[15px]">
                    <div className="text-white text-4xl lg:text-[70px] lg:leading-[75px] leading-[45px] font-bold mb-5 lg:mb-[5px] max-w-[600px]">
                      {item.title}
                    </div>

                    <div
                      className="text-white text-[20px] max-w-[550px] mb-7"
                      dangerouslySetInnerHTML={{ __html: item.content }}
                    ></div>
                    <Link
                      href={'/sign-in'}
                      className="text-white rounded bg-[var(--customColor)] text-[17px] px-[30px] py-[15px] font-bold"
                    >
                      GET STARTED
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </section>
  )
}
