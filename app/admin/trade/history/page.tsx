'use client'
import { MessageStore, NavStore } from '@/src/zustand/msgStore'
import { useEffect, useState, useRef } from 'react'
import TradeStore from '@/src/zustand/users/Trade'
import { formatMoney, formatTimeTo12Hour } from '@/lib/helpers'
import { User } from '@/src/interface/team/interface'
import { useAuthStore } from '@/src/zustand/authStore'
import Pagination from '@/components/Admin/Pagination'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const TradingViewOrders: React.FC = ({}) => {
  const { setMessage } = MessageStore()
  const { results, loading, count, getTrades, reshuffleResults } = TradeStore()
  const [currentPage, setCurrentPage] = useState(1)
  const [page_size] = useState(20)
  const [sort] = useState('-time')
  const prevPage = useRef(currentPage)
  const { pat } = NavStore()
  const { user } = useAuthStore()

  const pathname = usePathname()
  const url = '/trade/'

  useEffect(() => {
    reshuffleResults()

    if (user) {
      getTrads(user)
    }

    prevPage.current = currentPage
  }, [currentPage, user])

  const getTrads = (user: User) => {
    const params = pathname.includes('admin')
      ? `?limit=${page_size}&page=${currentPage}&sort=${sort}&status=1`
      : `?limit=${page_size}&page=${currentPage}&sort=${sort}&username=${user.username}&status=1`
    getTrades(`${url}${params}`, setMessage)
  }

  return (
    <div className="flex">
      <div className="f_custom_container">
        <div className="py-6">
          <div className="relative">
            <div className="w-full stat_card">
              <div className="overflow-auto mb-4">
                <table className="custom_table wide">
                  <thead>
                    <tr>
                      <th>S/N</th>
                      <th>Profit</th>
                      <th>Symbol</th>
                      <th>User</th>
                      <th>Take Profit</th>
                      <th>Stop Loss</th>
                      <th>Lot Size</th>
                      <th>Open</th>
                      <th>Close</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((item, index) => {
                      return (
                        <tr key={index}>
                          <td className="relative">
                            <div className="flex items-center">
                              {(currentPage - 1) * page_size + index + 1}
                            </div>
                          </td>
                          <td
                            className={
                              item.profit < 0
                                ? 'text-red-500'
                                : 'text-green-600'
                            }
                          >
                            <div className="flex items-center">
                              <div className="w-6 h-auto mr-5">
                                <Image
                                  loader={() =>
                                    `${pat}/uploads/${item.walletSymbol}`
                                  }
                                  style={{ height: '100%', width: '100%' }}
                                  src={`/${item.walletSymbol}`}
                                  loading="lazy"
                                  sizes="100vw"
                                  className="w-6 h-auto"
                                  width={0}
                                  height={0}
                                  alt="Symbol"
                                />
                              </div>
                              {formatMoney(item.profit)} <br />{' '}
                              {formatMoney(item.closePrice, '')}
                            </div>
                          </td>
                          <td>
                            {item.symbol} <br /> {formatMoney(item.entry, '')}
                          </td>

                          <td>{item.username}</td>
                          <td>
                            {formatMoney(item.tpAmount)} <br />{' '}
                            {formatMoney(item.tp, '')}
                          </td>
                          <td>
                            {formatMoney(item.slAmount)} <br />
                            {formatMoney(item.sl, '')}
                          </td>
                          <td>{`${item.lotSize} ${item.type}`}</td>
                          <td>
                            <div>
                              {formatTimeTo12Hour(Number(item.time))}
                              <br />{' '}
                              {new Date(Number(item.time)).toLocaleDateString(
                                'en-US'
                              )}
                            </div>
                          </td>
                          <td>
                            <div>
                              {formatTimeTo12Hour(Number(item.closeTime))}
                              <br />{' '}
                              {new Date(
                                Number(item.closeTime)
                              ).toLocaleDateString('en-US')}
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center flex-wrap mb-3">
                {loading && (
                  <button className="custom_btn line mr-4">
                    <i className="bi bi-opencollective loading mr-2"></i>
                    Loading
                  </button>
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
        </div>
      </div>
    </div>
  )
}

export default TradingViewOrders
