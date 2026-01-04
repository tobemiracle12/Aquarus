import Link from 'next/link'
import { useTheme } from '../../context/ThemeContext'
import { useState, useEffect } from 'react'
import { useAuthStore } from '@/src/zustand/authStore'
import { NavStore } from '@/src/zustand/msgStore'
import { usePathname, useRouter } from 'next/navigation'
import SaleStore from '@/src/zustand/team/Sale'
import { MessageStore } from '@/src/zustand/msgStore'
import ReviewStore from '@/src/zustand/team/Review'
import EmailStore from '@/src/zustand/team/Email'
import FaqStore from '@/src/zustand/team/Faq'
import AffiliateStore from '@/src/zustand/team/Affiliate'
import PlanStore from '@/src/zustand/team/Plan'
import CompanyStore from '@/src/zustand/team/Company'
import UserStore from '@/src/zustand/team/User'
import { Get } from '@/lib/api'
import { User } from '@/src/interface/team/interface'
import SuggestionStore from '@/src/zustand/team/Suggestion'

export default function MainHeader() {
  const [isListActive, setIsListActive] = useState(false)
  const [isSearch, setIsSearch] = useState(false)
  const [users, setUsers] = useState<User[]>([])
  const { theme, toggleTheme } = useTheme()
  const { toggleVNav, setPat } = NavStore()
  const router = useRouter()
  const { getItems } = SaleStore()
  const { setMessage } = MessageStore()
  const { getReviews } = ReviewStore()
  const { getSuggestions } = SuggestionStore()
  const { getEmailItems } = EmailStore()
  const { getFaqs } = FaqStore()
  const { getPlans } = PlanStore()
  const { getAffiliates } = AffiliateStore()
  const { getCompanies } = CompanyStore()
  const { getUsers } = UserStore()
  const pathname = usePathname()
  const { user } = useAuthStore()

  useEffect(() => {
    if (user && user.status !== 'Admin') {
      router.push('/')
      return
    } else if (user === null) {
      router.push('/')
      return
    }

    // getStaffs("/staffs/?limit=20", setMessage);
    getReviews('/reviews/?limit=20&sort=-time', setMessage)
    getAffiliates('/affiliates/?limit=20&sort=-time', setMessage)
    getFaqs('/faq/?limit=20&sort=-time', setMessage)
    getItems('/tokens', setMessage)
    getEmailItems('/emails/?limit=30', setMessage)
    getUsers('/users/?limit=20&page=1&sort=-dateCreated', setMessage)
    getPlans('/plans/?limit=20&page=1&sort=-time', setMessage)
    getCompanies('/company/?limit=2&page=1', setMessage)
    getSuggestions('/company/suggestion/limit=50', setMessage)

    setPat('https://aquariusdutch.online/aquarius/api')
  }, [user])

  useEffect(() => {
    setIsListActive(false)
  }, [pathname])

  const handleInputChange = async (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { value } = e.target
    const response = await Get(`/users/find/?username=${value}`)
    setUsers(response.data.results as User[])
    setIsListActive(true)
  }

  const deactivateList = () => {
    setTimeout(() => {
      setIsListActive(false)
    }, 200)
  }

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
      <div className="relative flex sm:flex-none flex-1">
        <div
          onClick={() => setIsSearch((e) => !e)}
          className="top_circles diff"
        >
          <i className="bi bi-search"></i>
        </div>
        <div
          className={`overflow-hidden px-2 ${
            isSearch ? 'flex-1 ml-2 flex' : 'hidden'
          } sm:flex items-center bg-[var(--secondary)] rounded-[10px] border border-[var(--border)]`}
        >
          <i className="bi bi-search mr-2"></i>
          <input
            type="search"
            placeholder="Search user"
            onBlur={deactivateList}
            onChange={handleInputChange}
            className="flex-1  py-2 bg-transparent border-none outline-none"
          />
        </div>
        {isListActive && (
          <div className="absolute bg-[var(--secondary)] max-h-[200px] border border-[var(--border)] w-full top-[45px] left-0 z-10 rounded-[10px] overflow-auto">
            {users.map((item, index) => (
              <Link
                key={index}
                href={`/admin/users/create-user/?id=${item.id}`}
                className="inner_nav_items"
              >
                {item.username}
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className={`free flex ml-auto ${isSearch ? 'hidden' : 'active'} `}>
        <div onClick={toggleTheme} className="top_circles">
          {theme === 'light' ? (
            <i className="bi bi-moon "></i>
          ) : (
            <i className="bi bi-sun "></i>
          )}
        </div>
        <Link href="/admin/notifications" className="top_circles">
          <i className="bi bi-bell"></i>
        </Link>
        <div onClick={() => logout()} className="top_circles">
          <i className="bi bi-power"></i>
        </div>
      </div>
    </div>
  )
}
