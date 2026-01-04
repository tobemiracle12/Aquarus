import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
// import { useAuthStore } from "@/src/zustand/authStore";
import { usePathname, useRouter } from 'next/navigation'
import { NavStore } from '@/src/zustand/msgStore'

export default function Navigation() {
  const [isPageActive, setPage] = useState(false)
  const [isSettingActive, setSetting] = useState(false)
  const [isTransactionActive, setTransaction] = useState(false)
  // const [isTokenActive, setToken] = useState(false)
  // const [isTradeActive, setTrade] = useState(false)
  // const { user } = useAuthStore();
  const pathname = usePathname()
  const router = useRouter()
  const { toggleVNav, vNav, clearNav } = NavStore()

  const offStates = () => {
    // setTrade(false)
    setTransaction(false)
    setSetting(false)
    setPage(false)
    // setToken(false)
  }

  useEffect(() => {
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
        <div className="top_header h-full justify-center items-center">
          <Link href="/">
            <Image
              style={{ height: 'auto' }}
              src="/logoHeader.png"
              loading="lazy"
              width={0}
              height={0}
              sizes="100vw"
              className="h-auto w-[130px] mb-2"
              alt="Aquarius Logo"
            />
          </Link>
        </div>

        <div className="px-3">
          <Link
            href="/admin"
            className={`nav_items ${pathname === '/admin' ? 'active' : ''}`}
          >
            <i className="bi bi-speedometer2 mr-2"></i>
            Dashboard
          </Link>
          <Link
            href="/admin/users"
            className={`nav_items ${
              pathname.includes('users') ? 'active' : ''
            }`}
          >
            <i className="bi bi-people mr-2"></i>
            Users
          </Link>
          <Link
            href="/admin/plans"
            className={`nav_items ${
              pathname.includes('plans') ? 'active' : ''
            }`}
          >
            <i className="bi bi-bounding-box mr-2"></i>
            Plans
          </Link>

          <Link
            href="/admin/earnings"
            className={`nav_items ${
              pathname.includes('earnings') ? 'active' : ''
            }`}
          >
            <i className="bi bi-cash-stack mr-2"></i>
            Earnings
          </Link>
          <Link
            href="/admin/referrals"
            className={`nav_items ${
              pathname.includes('referrals') ? 'active' : ''
            }`}
          >
            <i className="bi bi-diagram-3 mr-2"></i>
            Referrals
          </Link>
          <Link
            href="/admin/wallets"
            className={`nav_items ${
              pathname.includes('wallets') ? 'active' : ''
            }`}
          >
            <i className="bi bi-wallet2 mr-2"></i>
            Wallets
          </Link>
          <Link
            href="/admin/loans"
            className={`nav_items ${
              pathname.includes('loans') ? 'active' : ''
            }`}
          >
            <i className="bi bi-coin mr-2"></i>
            Loans
          </Link>
          <Link
            href="/admin/terms"
            className={`nav_items ${
              pathname.includes('terms') ? 'active' : ''
            }`}
          >
            <i className="bi bi-wallet2 mr-2"></i>
            Terms
          </Link>
          {/* <div className={`nav_drop ${isTradeActive ? 'tri' : ''}`}>
            <div
              className={`nav_items ${
                pathname.includes('trade') ? 'active' : ''
              }`}
              onClick={() => setTrade((e) => !e)}
            >
              <i className="bi bi-briefcase mr-2"></i>
              Trading
              <i
                className={`bi bi-caret-down-fill ml-auto ${
                  isTradeActive ? 'active' : ''
                }`}
              ></i>
            </div>
            <div className="bg-[var(--secondary)] rounded-[5px] overflow-hidden ">
              <Link href="/admin/trade/" className="inner_nav_items">
                Active
              </Link>
              <Link href="/admin/trade/demo" className="inner_nav_items">
                Demo
              </Link>
              <Link href="/admin/trade/history" className="inner_nav_items">
                History
              </Link>
            </div>
          </div> */}

          <div className={`nav_drop ${isTransactionActive ? 'tri' : ''}`}>
            <div
              className={`nav_items ${
                pathname.includes('transaction') ? 'active' : ''
              }`}
              onClick={() => setTransaction((e) => !e)}
            >
              <i className="bi bi-cash-coin mr-2"></i>
              Transactions
              <i
                className={`bi bi-caret-down-fill ml-auto ${
                  isTransactionActive ? 'active' : ''
                }`}
              ></i>
            </div>
            <div className="bg-[var(--secondary)] rounded-[5px] overflow-hidden ">
              <Link
                href="/admin/transactions/active-deposits"
                className="inner_nav_items"
              >
                Active
              </Link>
              <Link
                href="/admin/transactions/pending"
                className="inner_nav_items"
              >
                Pending
              </Link>
              <Link href="/admin/transactions" className="inner_nav_items">
                History
              </Link>
            </div>
          </div>

          {/* <div className={`nav_drop ${isTokenActive ? 'quad' : ''}`}>
            <div
              className={`nav_items ${
                pathname.includes('token') ? 'active' : ''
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
              <Link href="/admin/token" className="inner_nav_items">
                Token Chart
              </Link>
              <Link href="/admin/token/token-sales" className="inner_nav_items">
                Set Token Sales
              </Link>

              <Link href="/admin/loans" className="inner_nav_items">
                Loans
              </Link>
              <Link href="/admin/affiliates" className="inner_nav_items">
                Affiliate
              </Link>
            </div>
          </div> */}

          <div className={`nav_drop ${isPageActive ? 'quad' : ''}`}>
            <div className="nav_items" onClick={() => setPage((e) => !e)}>
              <i className="bi bi-stack mr-2"></i>
              Pages
              <i
                className={`bi bi-caret-down-fill ml-auto ${
                  isPageActive ? 'active' : ''
                }`}
              ></i>
            </div>
            <div className="bg-[var(--secondary)] rounded-[5px] overflow-hidden ">
              <Link href="/admin/pages/about" className="inner_nav_items">
                About
              </Link>
              <Link href="/admin/pages/posts" className="inner_nav_items">
                Posts
              </Link>
              <Link href="/admin/pages/staffs" className="inner_nav_items">
                Staffs
              </Link>
              <Link href="/admin/pages/faq" className="inner_nav_items">
                faq
              </Link>
            </div>
          </div>

          <div className={`nav_drop ${isSettingActive ? 'quad' : ''}`}>
            <div
              className={`nav_items ${
                pathname.includes('settings') ? 'active' : ''
              }`}
              onClick={() => setSetting((e) => !e)}
            >
              <i className="bi bi-gear mr-2"></i>
              Settings
              <i
                className={`bi bi-caret-down-fill ml-auto ${
                  isSettingActive ? 'active' : ''
                }`}
              ></i>
            </div>
            <div className="bg-[var(--secondary)] rounded-[5px] overflow-hidden ">
              <Link href="/admin/settings/company" className="inner_nav_items">
                Company
              </Link>
              <Link href="/admin/settings/emails" className="inner_nav_items">
                Emails
              </Link>
              <Link
                href="/admin/settings/suggestions"
                className="inner_nav_items"
              >
                Suggestions
              </Link>
              <Link href="/admin/settings/reviews" className="inner_nav_items">
                Review
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
