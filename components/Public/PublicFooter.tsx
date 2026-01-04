'use client'
import Link from 'next/link'
import Image from 'next/image'
import CompanyStore from '@/src/zustand/team/Company'

export default function PublicFooter() {
  const { formData } = CompanyStore()
  return (
    <>
      <div className="flex justify-center lg:py-[60px] py-[40px] bg-gradient-to-r from-[#8391A0] to-[#C1CACF] min-h-[40px] px-[15px]">
        <div className="customContainer">
          <div className="flex justify-between items-center flex-wrap">
            <div className="text-[var(--backgroundColor)] lg:text-[40px] text-[23px] mb-4 font-semibold">
              {formData.companyName}
            </div>
            <Link
              className=" flex text-[20px] text-white bg-[var(--customColor)] rounded py-[10px] px-[30px]"
              href={'/sign-up'}
            >
              Open Account
              <i className="bi bi-caret-right-square-fill w-4 h-4 ml-3"></i>
            </Link>
          </div>
        </div>
      </div>

      <div
        className="flex justify-center relative bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/investmentImage17.jpg')",
        }}
      >
        <div className="bg-[#0C243C] w-full h-full opacity-80 left-0 top-0 absolute"></div>
        <div className="customContainer py-[70px] relative">
          <div className="flex flex-col">
            <div className="grid lg:grid-cols-4 w-full  mb-12 px-[15px]">
              <div className="flex flex-col mb-8 md:mb-0">
                <div className="border-l-[6px] border-l-cyan-600 pl-2 text-[16px] lg:text-[25px] text-[var(--backgroundColor)] font-bold mb-4 leading-[25px]">
                  SERVICES
                </div>

                <Link
                  href={'/'}
                  className="text mb-2 text-[var(--backgroundColor)] cursor-pointer"
                >
                  Home
                </Link>
                <Link
                  href={'/investment'}
                  className="text-[var(--backgroundColor)] mb-2 cursor-pointer"
                >
                  Investment
                </Link>
                <Link
                  href={'/faq'}
                  className="text-[var(--backgroundColor)] mb-2 cursor-pointer"
                >
                  Faq
                </Link>

                <Link
                  href={'/blog'}
                  className="text-[var(--backgroundColor)] mb-2 cursor-pointer"
                >
                  Blog
                </Link>
              </div>
              <div className="flex flex-col mb-8 md:mb-0">
                <div className="border-l-[6px] border-l-cyan-600 pl-2 text-[16px] lg:text-[25px] text-[var(--backgroundColor)] font-bold mb-4 leading-[25px]">
                  COMPANY
                </div>

                <Link
                  href={'/about'}
                  className="text mb-2 text-[var(--backgroundColor)] cursor-pointer"
                >
                  About Us
                </Link>

                <Link
                  href={'/contact'}
                  className="text-[var(--backgroundColor)]"
                >
                  Contact Us
                </Link>
              </div>

              <div className="flex flex-col mb-8 md:mb-0">
                <div className="border-l-[6px] border-l-cyan-600 pl-2 text-[16px] lg:text-[25px] text-[var(--backgroundColor)] font-bold mb-4 leading-[25px]">
                  CUSTOMERS
                </div>

                <Link
                  href={'/'}
                  className="text mb-2 text-[var(--backgroundColor)] cursor-pointer"
                >
                  Agreement
                </Link>

                <Link
                  href={'/terms-conditions'}
                  className="text-[var(--backgroundColor)] mb-2 cursor-pointer"
                >
                  {' '}
                  Terms & conditions
                </Link>

                <Link
                  href={'/privacy-policy'}
                  className="text-[var(--backgroundColor)] mb-2 cursor-pointer"
                >
                  {' '}
                  Privacy Policy
                </Link>
              </div>

              <div className="flex flex-col mb-8 md:mb-0">
                <Image
                  style={{ height: 'auto' }}
                  src="/logoFooter.png"
                  loading="lazy"
                  sizes="100vw"
                  className="w-[150px] mb-4 "
                  width={0}
                  height={0}
                  alt="Investment Logo"
                />
                <div className="flex mb-2">
                  <i className="bi bi-geo-alt-fill text-[var(--customColor)] mr-2"></i>
                  <div className="text mb-2 text-[var(--backgroundColor)]">
                    {formData.companyAddress}
                  </div>
                </div>
                <div className="flex mb-2">
                  <i className="bi bi-envelope-fill text-[var(--customColor)] mr-2"></i>
                  <div className="text mb-2 text-[var(--backgroundColor)]">
                    {formData.systemEmail}
                  </div>
                </div>
                <div className="flex">
                  <i className="bi bi-telephone-fill text-[var(--customColor)] mr-2"></i>
                  <div className="text mb-2 text-[var(--backgroundColor)]">
                    +6221.2002.2012
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap justify-between px-[15px]">
              <div className="text-[var(--backgroundColor)] text-[14px] mb-4">
                Copyright © {new Date().getFullYear()} GetTrade, All rights
                reserved. Powered by MoxCreative.
              </div>
              <div className="flex text-white lg:text-[20px]">
                <Link href={'/'}>
                  <i className="bi bi-facebook mr-4"></i>
                </Link>
                <Link href={'/'}>
                  {' '}
                  <i className="bi bi-twitter mr-4"></i>
                </Link>
                <Link href={'/'}>
                  <i className="bi bi-youtube mr-4"></i>
                </Link>
                <Link href={'/'}>
                  <i className="bi bi-instagram mr-4"></i>
                </Link>
                <Link href={'/'}>
                  <i className="bi bi-linkedin"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
