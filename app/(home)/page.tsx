'use client'
import Link from 'next/link'
import Hero from '@/components/Public/Hero'
import Image from 'next/image'
import Testimonial from '@/components/Public/Testimonial'
import {
  Bitcoin,
  Briefcase,
  HandCoins,
  PiggyBank,
  TrendingUp,
  Wallet,
} from 'lucide-react'
import ProductRange from '@/components/Public/ProductRange'
import WhoWeAre from '@/components/Public/WhoWeAre'
import Partners from '@/components/Public/Partners'
import PlanPricing from '@/components/Public/PlanPricing'
import Investment from '@/components/Public/Investment'
import Blog from '@/components/Public/Blog'

export default function Home() {
  return (
    <div>
      <Hero />

      {/* ///////WELCOME SECTION//////////// */}
      <ProductRange />

      <WhoWeAre />

      <Partners />

      {/* ///////BLOG1 SECTION//////////// */}

      <div className="flex py-[70px] justify-center relative min-h-[500px] px-[15px] mt-[70px]">
        <Image
          src="/investmentImage5.jpg"
          sizes="100vw"
          className="h-full w-full object-cover absolute z-0 top-0 left-0"
          width={0}
          height={0}
          alt="Investment"
        />
        <div className="customContainer">
          <div className="grid md:grid-cols-2">
            <div className="flex flex-col items-start z-20">
              <div className="border-l-[6px] border-l-yellow-300 pl-2 text-[15px] lg:text-[25px] text-[var(--customColor)] font-bold leading-[25px] mb-8">
                RELIABLE COMPANY
              </div>

              <div className="lg:text-[40px] text-[26px] text-[var(--backgroundColor)] lg:leading-12 leading-9 max-w-[500px] mb-5 font-semibold">
                Investments that will make you grow
              </div>
            </div>
            <div className="flex flex-col z-20">
              <div className="text-[var(--backgroundColor)] mb-3 text-[20px]">
                Aquarius Dutch is built on a foundation of integrity,
                transparency, and proven financial expertise. We operate with
                strict risk management standards, secure trading infrastructure,
                and real-time market data to ensure our clients trade with
                confidence. Our platform is designed to deliver consistent
                performance, reliable execution to global markets across all
                market conditions.
              </div>

              <div className="text-[var(--backgroundColor)] text-[20px] mb-8">
                Trusted by millions of users worldwide, Aquarius Dutch
                prioritizes client protection, regulatory best practices, and
                long-term value creation. Through advanced technology,
                professional support, and continuous innovation, we empower
                investors to grow their portfolios securely while maintaining
                full transparency over their investments.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ///////BLOG2 SECTION//////////// */}
      <div className="flex justify-center py-[90px] bg-[var(--backgroundColor)] px-[15px]">
        <div className="customContainer">
          <div className="grid lg:grid-cols-4 grid-cols-2 w-full rounded-2xl shadow-2xl -mt-[170px] z-20 relative bg-white">
            <div className="flex flex-col text-center justify-center leading-4 py-[65px] px-[20px]">
              <div className="lg:text-[40px] text-[26px] text-[var(--customColor)] mb-[27px] font-semibold">
                {' '}
                600,000+
              </div>
              <div className="lg:text-[20px] text-[16px] text-[var(--primaryTextColor)]">
                Instruments
              </div>
            </div>
            <div className="flex flex-col text-center justify-center leading-4 py-[65px] px-[20px]">
              <div className="lg:text-[40px] text-[26px] text-[var(--customColor)] mb-[27px] font-semibold">
                {' '}
                40+
              </div>
              <div className="lg:text-[20px] text-[16px] text-[var(--primaryTextColor)]">
                Markets
              </div>
            </div>
            <div className="flex flex-col text-center justify-center leading-4 py-[65px] px-[20px]">
              <div className="lg:text-[40px] text-[26px] text-[var(--customColor)] mb-[27px] font-semibold">
                {' '}
                $50 Million
              </div>
              <div className="lg:text-[20px] text-[16px] text-[var(--primaryTextColor)]">
                Charter Capital
              </div>
            </div>
            <div className="flex flex-col text-center justify-center leading-4 py-[65px] px-[20px]">
              <div className="lg:text-[40px] text-[26px] text-[var(--customColor)] mb-[27px] font-semibold">
                {' '}
                23 yrs
              </div>
              <div className="lg:text-[20px] text-[16px] text-[var(--primaryTextColor)]">
                Of Experience
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center lg:py-[50px] bg-[var(--backgroundColor)] px-[15px]">
        <div className="customContainer">
          <div className="flex flex-col items-center">
            <div className="flex flex-col text-center max-w-[550px] mb-8">
              <div className="lg:text-[20px] text-[18px] text-[var(--customColor)] mb-3">
                OUR CORE SERVICES
              </div>
              <div className="lg:text-[38px] text-[25px] text-[var(--primaryTextColor)] mb-3 font-bold leading-[38px]">
                Smart Financial Solutions for Every Investor
              </div>
              <div className="text-[secondaryTextColor] text-center text-[20px]">
                Aquarius Dutch delivers secure, innovative, and
                performance-driven investment services designed to help
                individuals and institutions grow wealth with confidence in
                global financial markets.
              </div>
            </div>

            <div className="grid md:grid-cols-3 w-full gap-7">
              <div className="flex flex-col shadow-lg py-[20px] px-[25px] items-center">
                <PiggyBank className="w-[60px] h-[60px] mb-1 text-[var(--customColor)]" />
                <div className="text-[var(--primaryTextColor)] text-[25px] font-bold hover:text-[var(--customColor)] mb-2">
                  Investing
                </div>
                <div className="text-[var(--secondaryTextColor)] mb-3 text-[20px]">
                  Build long-term wealth through diversified investment
                  strategies tailored to your financial goals and risk profile.
                </div>
                <Link href={'/'}>
                  <i className="bi bi-arrow-right hover:text-[var(--customColor)] text-[45px]"></i>
                </Link>
              </div>
              <div className="flex flex-col shadow-lg py-[20px] px-[25px] items-center">
                <TrendingUp className="w-[60px] h-[60px] mb-1 text-amber-300" />
                <div className="text-[var(--primaryTextColor)] text-[25px] font-bold hover:text-[var(--customColor)] mb-2">
                  Trading
                </div>
                <div className="text-[var(--secondaryTextColor)] mb-3 text-[20px]">
                  Access global markets with fast execution, real-time insights,
                  and advanced tools for informed trading decisions.
                </div>
                <Link href={'/'}>
                  <i className="bi bi-arrow-right hover:text-[var(--customColor)] text-[45px]"></i>
                </Link>
              </div>
              <div className="flex flex-col shadow-lg py-[20px] px-[25px] items-center">
                <Wallet className="w-[60px] h-[60px] mb-1 text-[var(--customColor)]" />
                <div className="text-[var(--primaryTextColor)] text-[25px] font-bold hover:text-[var(--customColor)] mb-2">
                  Mutual Fund
                </div>
                <div className="text-[var(--secondaryTextColor)] mb-3 text-[20px]">
                  Invest in professionally managed mutual funds designed to
                  balance growth, income, and risk efficiently.
                </div>
                <Link href={'/'}>
                  <i className="bi bi-arrow-right hover:text-[var(--customColor)] text-[45px]"></i>
                </Link>
              </div>
              <div className="flex flex-col shadow-lg py-[20px] px-[25px] items-center">
                <HandCoins className="w-[60px] h-[60px] mb-1 text-[var(--customColor)]" />
                <div className="text-[var(--primaryTextColor)] text-[25px] font-bold hover:text-[var(--customColor)] mb-2">
                  Wealth Management
                </div>
                <div className="text-[var(--secondaryTextColor)] mb-3 text-[20px]">
                  Personalized wealth management solutions that protect, grow,
                  and transfer your assets across generations.
                </div>
                <Link href={'/'}>
                  <i className="bi bi-arrow-right hover:text-[var(--customColor)] text-[45px]"></i>
                </Link>
              </div>
              <div className="flex flex-col shadow-lg py-[20px] px-[25px] items-center">
                <Bitcoin className="w-[60px] h-[60px] mb-1 text-[var(--customColor)]" />
                <div className="text-[var(--primaryTextColor)] text-[25px] font-bold hover:text-[var(--customColor)] mb-2">
                  Crypto Investment
                </div>
                <div className="text-[var(--secondaryTextColor)] mb-3 text-[20px]">
                  Explore digital assets with secure infrastructure, expert
                  analysis, and strategies aligned with modern financial
                  markets.
                </div>
                <Link href={'/'}>
                  <i className="bi bi-arrow-right hover:text-[var(--customColor)] text-[45px]"></i>
                </Link>
              </div>
              <div className="flex flex-col shadow-lg py-[20px] px-[25px] items-center">
                <Briefcase className="w-[60px] h-[60px] mb-1 text-[var(--customColor)]" />
                <div className="text-[var(--primaryTextColor)] text-[25px] font-bold hover:text-[var(--customColor)] mb-2">
                  Investment Advisory
                </div>
                <div className="text-[var(--secondaryTextColor)] mb-3 text-[20px]">
                  Receive expert guidance, market insights, and strategic
                  planning to help you make confident investment decisions.
                </div>
                <Link href={'/'}>
                  <i className="bi bi-arrow-right hover:text-[var(--customColor)] text-[45px]"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ///////BLOG4 SECTION//////////// */}
      <div className="flex justify-center py-[70px] relative lg:min-h-[500px] min-h-[350px] mt-[40px] px-[15px]">
        <Image
          src="/investmentImage5.jpg"
          sizes="100vw"
          className="h-full w-full object-cover absolute z-0 top-0 left-0"
          width={0}
          height={0}
          alt="Investment"
        />
        <div className="customContainer">
          <div className="flex flex-col max-w-[550px]">
            <div className="text-[var(--backgroundColor)] lg:text-[43px] text-[26px] lg:mb-4 mb-3 font-semibold z-20 lg:leading-[50px] leading-8">
              Get up to $600 plus 60 days of commission-free stocks & forex
              trades
            </div>
            <div className="text-[var(--backgroundColor)] z-20 lg:mb-8 mb-8 text-[20px]">
              Start investing with confidence on a secure global platform
              offering professional tools, real-time market access, and
              expert-driven strategies designed to help you grow and manage your
              wealth efficiently.
            </div>
            <div className="flex z-20">
              <Link
                className="lg:text-[20px] text-[14px] text-white bg-[var(--customColor)] rounded py-[10px] px-[30px]"
                href={'/sign-up'}
              >
                Open Account
                <i className="bi bi-caret-right-square-fill w-4 h-4 ml-3"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* /////// PRICING SECTION/ INVESTMENT //////////// */}
      <PlanPricing />

      <Investment />

      <div className="flex justify-center lg:py-[90px] py-[40px] relative px-[15px]">
        <Image
          src="/investmentImage16.jpg"
          sizes="100vw"
          className="h-full w-full object-cover absolute z-0 top-0"
          width={0}
          height={0}
          alt="Investment"
        />
        <div className="customContainer">
          <div className="grid lg:grid-cols-2 gap-10">
            <div className="flex flex-col">
              <div className="lg:text-[40px] text-[26px] text-[var(--primaryTextColor)] mb-[27px] z-20 font-semibold">
                Downloads{' '}
                <span className="text-[var(--customColor)]">
                  Aquarius Dutch
                </span>{' '}
                Apps
              </div>
              <div className="text-[var(--secondaryTextColor)] mb-5 z-20 text-[20px] leading-[25px]">
                Access your investments anytime, anywhere with the Aquarius
                Dutch mobile apps. Monitor markets in real time, manage your
                portfolio, execute trades, and stay informed with instant
                notifications—all from a secure and easy-to-use platform
                designed for modern investors.
              </div>
              <div className="flex gap-4">
                <Link href={'/'} className="z-20">
                  <Image
                    src="/AppStorebutton.png"
                    sizes="100vw"
                    className="lg:h-full lg:w-full h-[40px] w-auto object-cover"
                    width={0}
                    height={0}
                    alt="Investment"
                  />
                </Link>
                <Link href={'/'} className="z-20">
                  <Image
                    src="/GooglePlaybutton.png"
                    sizes="100vw"
                    className="lg:h-full lg:w-full h-[40px] w-auto object-cover"
                    width={0}
                    height={0}
                    alt="Investment"
                  />
                </Link>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/investmentImage6.png"
                sizes="100vw"
                className="lg:h-[550px] h-auto w-full lg:w-auto lg:object-cover object-contain lg:absolute z-20 -bottom-[150px] left-0"
                width={0}
                height={0}
                alt="Investment"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ////TESTIMONIAL SECTION//// */}
      <Testimonial />

      {/* ////NEWS SECTION//// */}
      <Blog />
    </div>
  )
}
