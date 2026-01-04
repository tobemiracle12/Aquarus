'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import TransactionStore from '@/src/zustand/team/Transaction'
import { formatMoney, formatTimeTo12Hour, formatDate } from '@/lib/helpers'
import Pagination from '@/components/Admin/Pagination'
import { MessageStore, NavStore } from '@/src/zustand/msgStore'
import Aside from '@/components/Dashboard/Aside'
import { useAuthStore } from '@/src/zustand/authStore'

const PendingTransactions: React.FC = () => {
  const url = '/transactions/'
  const { getItems, count, results, reshuffleResults } = TransactionStore()
  const [currentPage, setCurrentPage] = useState(1)
  const [page_size] = useState(20)
  const [sort] = useState('-time')
  const prevPage = useRef(currentPage)
  const { setMessage } = MessageStore()
  const { pat } = NavStore()
  const { user } = useAuthStore()

  useEffect(() => {
    reshuffleResults()
    const params = `?limit=${page_size}&page=${currentPage}&sort=${sort}&status=0&username=${user?.username}`
    getItems(`${url}${params}`, setMessage)
    prevPage.current = currentPage
  }, [currentPage, user])

  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Pending Transactions</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <div className="w-full stat_card">
              <div className="overflow-auto mb-4">
                <table className="custom_table">
                  <thead>
                    <tr>
                      <th>S/N</th>
                      <th>Username</th>
                      <th>Transaction</th>
                      <th>Amount</th>
                      <th>Plan</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((item, index) => (
                      <tr key={index}>
                        <td className="flex items-center relative">
                          <div className="flex items-center">
                            {(currentPage - 1) * page_size + index + 1}
                          </div>
                        </td>
                        <td>
                          <Link href={`/`}>{item.username}</Link>
                        </td>
                        <td>{item.transactionType}</td>
                        <td className="flex items-center">
                          <div className="w-6 h-auto mr-5">
                            {item.picture ? (
                              <Image
                                loader={() => `${pat}/uploads/${item.picture}`}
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
                        </td>
                        <td>{item.planName}</td>

                        <td>
                          <div>
                            {formatTimeTo12Hour(Number(item.time))}
                            <br /> {formatDate(Number(item.time))}
                          </div>
                        </td>
                        <td>
                          <div className="custom_btn line text-center">
                            Draft
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center flex-wrap mb-3">
                <Link
                  href={`/dashboard/transactions/fund`}
                  className="custom_btn sm:ml-auto mr-5"
                >
                  Top Up
                </Link>
                <Link
                  href={`/dashboard/transactions/deposit`}
                  className="custom_btn mr-5"
                >
                  Deposit
                </Link>
                <Link
                  href={`/dashboard/transactions/withdraw`}
                  className="custom_btn"
                >
                  Withdraw
                </Link>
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

export default PendingTransactions
