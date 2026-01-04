import Link from 'next/link'
import Image from 'next/image'
import { useEffect } from 'react'
// import { useAuthStore } from "@/src/zustand/authStore";
import { usePathname, useRouter } from 'next/navigation'
import { NavStore } from '@/src/zustand/msgStore'
import { useTheme } from '@/context/ThemeContext'

export default function Navigation() {
  // const [isTokenActive, setToken] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { toggleVNav, vNav, clearNav } = NavStore()
  const { theme } = useTheme()

  const offStates = () => {
    // setToken(false)
  }

  useEffect(() => {
    const translate = () => {
      const scriptTranslate = document.createElement('script')

      scriptTranslate.type = 'text/javascript'

      scriptTranslate.src =
        'https://translate.yandex.net/website-widget/v1/widget.js?widgetId=translate&pageLang=en&widgetTheme=light&autoMode=false'
      scriptTranslate.async = true

      scriptTranslate.id = 'translator'
      const app = document.querySelector('#append')
      if (app) {
        app.appendChild(scriptTranslate)
      } else {
        console.error('Could not find app node to append script element')
      }
    }

    translate()

    clearNav()
    offStates()
  }, [router, pathname])

  return (
    <div
      onClick={toggleVNav}
      // className={` ${vNav ? "left-0" : "left-[-100%]"} v_nav nav`}
      className={`${vNav ? 'left-0' : 'left-[-100%]'} vertical_nav`}
    >
      <div
        onClick={(e) => {
          e.stopPropagation()
        }}
        className="inner_nav"
      >
        <div id="append" className=" flex flex-col justify-center items-center">
          <Link href="/">
            <Image
              style={{ height: 'auto' }}
              src={theme === 'dark' ? '/logoFooter.png' : '/logoHeader.png'}
              loading="lazy"
              width={0}
              height={0}
              sizes="100vw"
              className="h-auto w-[150px] mb-2"
              alt="Kevin Rose Logo"
            />
          </Link>
          <div id="translate"></div>
        </div>

        <div className="px-3">
          <Link
            href="/dashboard"
            className={`nav_items ${pathname === '/dashboard' ? 'active' : ''}`}
          >
            <i className="bi bi-speedometer2 mr-2"></i>
            Dashboard
          </Link>
          <Link
            href="/dashboard/profile"
            className={`nav_items ${
              pathname.includes('profile') ? 'active' : ''
            }`}
          >
            <i className="bi bi-person mr-2"></i>
            Profile
          </Link>

          <Link
            href="/dashboard/active-deposits"
            className={`nav_items ${
              pathname.includes('active') ? 'active' : ''
            }`}
          >
            <i className="bi bi-piggy-bank mr-2"></i>
            Active Deposits
          </Link>

          <Link
            href="/dashboard/transactions"
            className={`nav_items ${
              pathname.includes('transactions') ? 'active' : ''
            }`}
          >
            <i className="bi bi-cash-coin mr-2"></i>
            Transaction History
          </Link>

          <Link
            href="/dashboard/pending"
            className={`nav_items ${
              pathname.includes('pending') ? 'active' : ''
            }`}
          >
            <i className="bi bi-cash mr-2"></i>
            Pending Transactions
          </Link>

          <Link
            href="/dashboard/earnings"
            className={`nav_items ${
              pathname.includes('earnings') ? 'active' : ''
            }`}
          >
            <i className="bi bi-cash-stack mr-2"></i>
            Earnings
          </Link>
          <Link
            href="/dashboard/referral"
            className={`nav_items ${
              pathname.includes('referral') ? 'active' : ''
            }`}
          >
            <i className="bi bi-diagram-3 mr-2"></i>
            Referral
          </Link>
          <Link
            href="/dashboard/loan"
            className={`nav_items ${pathname.includes('loan') ? 'active' : ''}`}
          >
            <i className="bi bi-coin mr-2"></i>
            Loan Request
          </Link>
          {/* <div className={`nav_drop ${isTokenActive ? 'tri' : ''}`}>
            <div
              className={`nav_items ${
                pathname.includes('token') ||
                pathname.includes('trade') ||
                pathname.includes('loan')
                  ? 'active'
                  : ''
              }`}
              onClick={() => setToken((e) => !e)}
            >
              <i className="bi bi-coin mr-2"></i>
              Programs
              <i
                className={`bi bi-caret-down-fill ml-auto ${
                  isTokenActive ? 'active' : ''
                }`}
              ></i>
            </div>

            <div className="bg-[var(--secondary)] rounded-[5px] overflow-hidden ">
              <Link href="/dashboard/trade" className="inner_nav_items">
                Trade
              </Link>
              <Link href="/dashboard/trade/history" className="inner_nav_items">
                Trade History
              </Link>

              <Link href="/dashboard/loan" className="inner_nav_items">
                Request Loan
              </Link>
            </div>
          </div> */}

          <Link
            href="/dashboard/settings"
            className={`nav_items ${
              pathname.includes('settings') ? 'active' : ''
            }`}
          >
            <i className="bi bi-gear mr-2"></i>
            Settings
          </Link>
        </div>
      </div>
    </div>
  )
}
