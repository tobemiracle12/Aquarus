import Link from 'next/link'
import { useTheme } from '../../context/ThemeContext'
import { useEffect } from 'react'
import { useAuthStore } from '@/src/zustand/authStore'
import { NavStore } from '@/src/zustand/msgStore'
import { useRouter } from 'next/navigation'
import SaleStore from '@/src/zustand/team/Sale'
import { MessageStore } from '@/src/zustand/msgStore'
import ReviewStore from '@/src/zustand/team/Review'
import EmailStore from '@/src/zustand/team/Email'
import FaqStore from '@/src/zustand/team/Faq'
import AffiliateStore from '@/src/zustand/team/Affiliate'
import PlanStore from '@/src/zustand/team/Plan'
import CompanyStore from '@/src/zustand/team/Company'
import CurrencytStore from '@/src/zustand/team/Currency'
import UserStore from '@/src/zustand/team/User'
import WalletStore from '@/src/zustand/team/Wallet'
import ReferralStore from '@/src/zustand/users/Referral'
import SuggestionStore from '@/src/zustand/team/Suggestion'

export default function MainHeader() {
  const { theme, toggleTheme } = useTheme()
  const { toggleVNav, setPat } = NavStore()
  const router = useRouter()
  const { getItems } = SaleStore()
  const { setMessage } = MessageStore()
  const { getSuggestions } = SuggestionStore()
  const { getReviews } = ReviewStore()
  const { getEmailItems } = EmailStore()
  const { getFaqs } = FaqStore()
  const { getPlans } = PlanStore()
  const { getAffiliates } = AffiliateStore()
  const { getCompanies } = CompanyStore()
  const { getCurrencies } = CurrencytStore()
  const { getReferrals } = ReferralStore()
  const { getUsers } = UserStore()
  const { getWallets } = WalletStore()
  const { user } = useAuthStore()

  useEffect(() => {
    setPat('https://aquariusdutch.online/aquarius/api')

    // if (typeof window !== 'undefined') {
    //   window.Tawk_API = window.Tawk_API || {}
    //   window.Tawk_LoadStart = new Date()
    //   const script = document.createElement('script')
    //   script.async = true
    //   script.src = 'https://embed.tawk.to/686340edeacb6d1910766fbc/1iv1rb8qm'
    //   script.charset = 'UTF-8'
    //   script.setAttribute('crossorigin', '*')
    //   document.body.appendChild(script)
    // }

    if (user && user.status === 'Admin') {
      router.push('/admin')
      return
    } else if (!user) {
      router.push('/')
      return
    }

    // getStaffs("/staffs/?limit=20", setMessage);

    getCurrencies('/currency/?limit=20', setMessage)
    getReviews('/reviews/?limit=20&sort=-time', setMessage)
    getAffiliates('/affiliates/?limit=20&sort=-time', setMessage)
    getFaqs('/faq/?limit=20&sort=-time', setMessage)
    getItems('/tokens', setMessage)
    getEmailItems('/emails/?limit=30', setMessage)
    getUsers('/users/?limit=20&page=1&sort=-dateCreated', setMessage)
    getPlans('/plans/?limit=20&page=1&sort=planMinimum', setMessage)
    getCompanies('/company/?limit=2&page=1', setMessage)
    getWallets(`/wallets/?username=${user?.username}&limit=30`, setMessage)
    getReferrals(`/referrals/?username=${user?.username}`, setMessage)
    getSuggestions('/company/suggestion/limit=50', setMessage)
  }, [user])

  // useEffect(() => {
  //   const script = document.createElement('script')
  //   script.type = 'text/javascript'
  //   script.async = true
  //   script.innerHTML = `var _smartsupp = _smartsupp || {};
  // _smartsupp.key = 'e435f1a9a125e3ee532afc6db488f751fd5d3407';
  // window.smartsupp||(function(d) {
  //   var s,c,o=smartsupp=function(){ o._.push(arguments)};o._=[];
  //   s=d.getElementsByTagName('script')[0];c=d.createElement('script');
  //   c.type='text/javascript';c.charset='utf-8';c.async=true;
  //   c.src='https://www.smartsuppchat.com/loader.js?';s.parentNode.insertBefore(c,s);
  // })(document);`
  //   document.body.appendChild(script)
  // }, [])

  const logout = () => {
    useAuthStore.getState().logout()
    router.push(`/`)
  }

  return (
    <div className="top_header bg-[var(--primary)] items-center sm:px-[20px] px-[10px]">
      <i
        className="bi bi-list cursor-pointer  mr-3 text-3xl"
        onClick={toggleVNav}
      ></i>
      <div className="text">
        Welcome back <br />
        <span className="page_title">{user?.username}</span>
      </div>

      <div className="flex ml-auto">
        <div onClick={toggleTheme} className="top_circles">
          {theme === 'light' ? (
            <i className="bi bi-moon "></i>
          ) : (
            <i className="bi bi-sun "></i>
          )}
        </div>
        <Link href="/dashboard/notifications" className="top_circles">
          <i className="bi bi-bell"></i>
        </Link>
        <div onClick={() => logout()} className="top_circles">
          <i className="bi bi-power"></i>
        </div>
      </div>
    </div>
  )
}
