'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import EarningStore from '@/src/zustand/team/Earning'
import { formatMoney, formatTimeTo12Hour, formatDate } from '@/lib/helpers'
import Pagination from '@/components/Admin/Pagination'
import { MessageStore, NavStore } from '@/src/zustand/msgStore'
import Aside from '@/components/Dashboard/Aside'
import { useAuthStore } from '@/src/zustand/authStore'

const Earnings: React.FC = () => {
  const url = '/transactions/earnings/'
  const { getItems, count, results, loading, reshuffleResults } = EarningStore()
  const [currentPage, setCurrentPage] = useState(1)
  const [page_size] = useState(20)
  const [sort] = useState('-time')
  const prevPage = useRef(currentPage)
  const { setMessage } = MessageStore()
  const { pat } = NavStore()
  const { user } = useAuthStore()

  useEffect(() => {
    reshuffleResults()
    if (user) {
      const params = `?limit=${page_size}&page=${currentPage}&sort=${sort}&username=${user.username}`
      getItems(`${url}${params}`, setMessage)
    }

    prevPage.current = currentPage
  }, [currentPage, user])

  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Earnings</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <div className="w-full stat_card">
              <div className="overflow-auto mb-4">
                <table className="custom_table">
                  <thead>
                    <tr>
                      <th>S/N</th>
                      <th>Username</th>
                      <th>Amount</th>
                      <th>Earning</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((item, index) => (
                      <tr key={index}>
                        <td className=" relative">
                          <div className="flex items-center">
                            {(currentPage - 1) * page_size + index + 1}
                          </div>
                        </td>
                        <td>
                          <Link href={`/`}>{item.username}</Link>
                        </td>
                        <td className="">
                          <div className="flex items-center">
                            <div className="w-6 h-auto mr-5">
                              {item.picture ? (
                                <Image
                                  loader={() =>
                                    `${pat}/uploads/${item.picture}`
                                  }
                                  style={{ height: '100%', width: '100%' }}
                                  src={`${pat}/uploads/${item.picture}`}
                                  loading="lazy"
                                  sizes="100vw"
                                  className="w-6 h-auto"
                                  width={0}
                                  height={0}
                                  alt="Kevin Rose"
                                />
                              ) : (
                                <Image
                                  style={{ height: '100%', width: '100%' }}
                                  src="/images/avatar.jpg"
                                  loading="lazy"
                                  sizes="100vw"
                                  className="w-6 h-auto"
                                  width={0}
                                  height={0}
                                  alt="Kevin Rose"
                                />
                              )}
                            </div>

                            {formatMoney(item.amount)}
                          </div>
                        </td>
                        <td>{formatMoney(item.earning)}</td>
                        <td>
                          <div>
                            {formatTimeTo12Hour(Number(item.time))}
                            <br /> {formatDate(Number(item.serverTime) * 1000)}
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

export default Earnings
