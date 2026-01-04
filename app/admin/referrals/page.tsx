'use client'
import { useState, useEffect, useRef } from 'react'
import { formatDate, formatMoney, formatTimeTo12Hour } from '@/lib/helpers'
import { useAuthStore } from '@/src/zustand/authStore'

import ReferralStore from '@/src/zustand/users/Referral'
import Link from 'next/link'
import { MessageStore } from '@/src/zustand/msgStore'
import Pagination from '@/components/Admin/Pagination'
import Aside from '@/components/Admin/Aside'

const Referrals: React.FC = () => {
  const { loading, referrals, getReferrals, count } = ReferralStore()

  const url = '/referrals/'
  const [currentPage, setCurrentPage] = useState(1)
  const [page_size] = useState(20)
  const [sort] = useState('-time')
  const prevPage = useRef(currentPage)
  const { setMessage } = MessageStore()
  const { user } = useAuthStore()

  useEffect(() => {
    if (user) {
      const params = `?limit=${page_size}&page=${currentPage}&sort=${sort}`
      getReferrals(`${url}${params}`, setMessage)
    }

    prevPage.current = currentPage
  }, [currentPage, user])

  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Referrals</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <div className="w-full stat_card mb-5">
              <div className="overflow-auto mb-4">
                <table className="custom_table sm">
                  <thead>
                    <tr>
                      <th>S/N</th>
                      <th>User</th>
                      <th>Referred</th>
                      <th>Commission</th>
                      <th>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {referrals.map((item, index) => (
                      <tr key={index}>
                        <td className=" relative">
                          <div className="flex items-center">
                            {(currentPage - 1) * page_size + index + 1}
                          </div>
                        </td>
                        <td>
                          <Link href={`/admin/users`}>{item.username}</Link>
                        </td>
                        <td>
                          <Link href={`/admin/users`}>
                            {item.referralUsername}
                          </Link>
                        </td>
                        <td>{formatMoney(item.commission)}</td>

                        <td>
                          <div>
                            {formatTimeTo12Hour(Number(item.time))}
                            <br /> {formatDate(Number(item.time))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center flex-wrap mb-3">
                {loading ? (
                  <>
                    <button className="custom_btn line mr-4">
                      <i className="bi bi-opencollective loading mr-2"></i>
                      Loading
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href={`/dashboard/transactions/deposit`}
                      className="custom_btn sm:ml-auto"
                    >
                      Deposit
                    </Link>
                    <Link
                      href={`/dashboard/transactions/withdraw`}
                      className="custom_btn ml-3"
                    >
                      Withdraw
                    </Link>
                  </>
                )}
              </div>

              <Pagination
                currentPage={currentPage}
                totalItems={count}
                pageSize={page_size}
                onPageChange={setCurrentPage}
              />
            </div>
          </div>
          <Aside />
        </div>
      </div>
    </>
  )
}

export default Referrals
