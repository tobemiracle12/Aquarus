'use client'
import Link from 'next/link'
import Image from 'next/image'
import { MessageStore, NavStore } from '@/src/appInfoStore'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useAuthStore } from '@/src/zustand/authStore'
import FaqStore from '@/src/zustand/team/Faq'
import PlanStore from '@/src/zustand/team/Plan'
import AffiliateStore from '@/src/zustand/team/Affiliate'
import CompanyStore from '@/src/zustand/team/Company'
import ReviewStore from '@/src/zustand/team/Review'
import AboutStore from '@/src/zustand/team/About'

export default function PublicHeader() {
  const { toggleVNav, vNav } = NavStore()
  const pathName = usePathname()
  const { user } = useAuthStore()
  const router = useRouter()
  const { getFaqs } = FaqStore()
  const { getAbouts } = AboutStore()
  const { getPlans } = PlanStore()
  const { getAffiliates } = AffiliateStore()
  const { getCompanies } = CompanyStore()
  const { getReviews } = ReviewStore()
  const { setMessage } = MessageStore()
  useEffect(() => {
    const translate = () => {
      const scriptTranslate = document.createElement('script')

      scriptTranslate.type = 'text/javascript'

      scriptTranslate.src =
        'https://translate.yandex.net/website-widget/v1/widget.js?widgetId=translate&pageLang=en&widgetTheme=light&autoMode=false'
      scriptTranslate.async = true

      scriptTranslate.id = 'translatorFront'
      const app = document.querySelector('#append')
      if (app) {
        app.appendChild(scriptTranslate)
      } else {
        console.error('Could not find app node to append script element')
      }
    }

    translate()

    if (typeof window !== 'undefined') {
      window.Tawk_API = window.Tawk_API || {}
      window.Tawk_LoadStart = new Date()
      const script = document.createElement('script')
      script.async = true
      script.src = 'https://embed.tawk.to/695100394a5992197de18a0b/1jdi6hot1'
      script.charset = 'UTF-8'
      script.setAttribute('crossorigin', '*')
      document.body.appendChild(script)
    }

    const query = window.location.search
    const ref = new URLSearchParams(query).get('ref')
    if (ref) {
      localStorage.setItem('referral', ref)
    }
    // getReviews('/reviews/?limit=10', setMessage)
    // getAffiliates('/affiliates/?limit=20', setMessage)
    // getPlans('/plans/?sort=planMinimum', setMessage)
    // getFaqs('/faq/?limit=50', setMessage)
    // getItems('/tokens', setMessage)
    // getStaffs('/staffs/?limit=20', setMessage)
    // getTerms('/terms/?limit=20', setMessage)
    // getAbouts('/about/?limit=100', setMessage)
    // getCompanies('/company/?limit=10', setMessage)
    // getBlogs(`/blog/?limit=150`, setMessage)
    // if (process.env.NODE_ENV === 'development') {
    //   setPat(String(process.env.NEXT_PUBLIC_DEV_API_URL))
    // } else {
    //   setPat('https://amberenergyltd.online/amber/api')
    // }
  }, [])

  useEffect(() => {
    getReviews('/reviews/?limit=20&sort=-time', setMessage)
    getAffiliates('/affiliates/?limit=20&sort=-time', setMessage)
    getFaqs('/faq/?limit=20&sort=-time', setMessage)
    getPlans('/plans/?limit=20&page=1&sort=planMinimum', setMessage)
    getCompanies('/company/?limit=2&page=1', setMessage)
    getAbouts(`/about/?limit=40`, setMessage)
  }, [user])
  const logout = () => {
    useAuthStore.getState().logout()
    router.push(`/`)
  }
  return (
    <header className="bg-[var(--backgroundColor)] text-[var(--primaryTextColor)] py-2 flex justify-center">
      <div className="custom-container">
        <div className="flex justify-between w-full items-center">
          <Link href="/" className="sm:w-40 w-32 max-w-40">
            <Image
              style={{ height: 'auto' }}
              src="/logoHeader.png"
              loading="lazy"
              sizes="100vw"
              className="sm:w-40 w-32"
              width={0}
              height={0}
              alt="Investment Logo"
            />
          </Link>

          <ul
            className={`${
              vNav ? 'left-0' : '-left-[400px]'
            } lg:flex h-full fixed lg:relative bg-[var(--backgroundColor)] lg:left-0 top-0 z-40 px-[15px] py-[15px]`}
          >
            <li>
              <Link href="/" className="sm:w-40 w-32 max-w-40 lg:hidden">
                <Image
                  style={{ height: 'auto' }}
                  src="/logoHeader.png"
                  loading="lazy"
                  sizes="100vw"
                  className="sm:w-40 w-32"
                  width={0}
                  height={0}
                  alt="Investment Logo"
                />
              </Link>
              <Link
                className={`navLinks ${pathName === '/' ? '' : ''}`}
                href={`/`}
              >
                HOME
              </Link>
            </li>
            <li>
              <Link
                className={`navLinks ${pathName === '/about' ? '' : ''}`}
                href={`/about`}
              >
                ABOUT US
              </Link>
            </li>
            <li>
              <Link
                className={`navLinks ${pathName === '/commodity' ? '' : ''}`}
                href={`/commodity`}
              >
                COMMODITIES
              </Link>
            </li>

            <li>
              <Link
                className={`navLinks ${pathName === '/investment' ? '' : ''}`}
                href={`/investment`}
              >
                INVESTMENT
              </Link>
            </li>
            <li>
              <Link
                className={`navLinks ${pathName === '/faq' ? '' : ''}`}
                href={`/faq`}
              >
                FAQ
              </Link>
            </li>
            <li>
              <Link
                className={`navLinks ${pathName === '/contact' ? '' : ''}`}
                href={`/contact`}
              >
                CONTACT
              </Link>
            </li>
            <li>
              <Link
                className={`navLinks ${pathName === '/blog' ? '' : ''}`}
                href={`/blog`}
              >
                BLOG
              </Link>
            </li>
            {user ? (
              <>
                <li onClick={logout} className="cursor-pointer">
                  <div
                    className={`navLinks font-bold text-[var(--customColor)]`}
                  >
                    LOG OUT
                  </div>
                </li>
                <li className="rounded-3xl bg-[var(--customColor)]">
                  {user?.status === 'User' ? (
                    <Link
                      className={`navLinks btn font-bold text-white`}
                      href={`/dashboard`}
                    >
                      DASHBOARD
                    </Link>
                  ) : (
                    <Link
                      className={`navLinks btn font-bold text-white`}
                      href={`/admin`}
                    >
                      ADMIN
                    </Link>
                  )}
                </li>
              </>
            ) : (
              <>
                {' '}
                <li className=" cursor-pointer">
                  <Link
                    className={`navLinks font-bold text-[var(--customColor)] ${
                      pathName === '/sign-up' ? '' : ''
                    }`}
                    href={`/sign-in`}
                  >
                    SIGN IN
                  </Link>
                </li>{' '}
                <li className="rounded-3xl bg-[var(--customColor)] cursor-pointer">
                  <Link
                    className={`navLinks btn font-bold text-white ${
                      pathName === '/sign-up' ? '' : ''
                    }`}
                    href={`/sign-up`}
                  >
                    OPEN ACCOUNT
                  </Link>
                </li>
              </>
            )}
          </ul>

          <i
            onClick={toggleVNav}
            className="bi bi-list font-bold lg:hidden text-3xl text-[var(--customColor)] cursor-pointer"
          ></i>
        </div>
      </div>
    </header>
  )
}
