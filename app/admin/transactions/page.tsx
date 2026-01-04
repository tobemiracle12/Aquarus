'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import TransactionStore from '@/src/zustand/team/Transaction'
import { formatMoney, formatTimeTo12Hour, formatDate } from '@/lib/helpers'
import { usePathname } from 'next/navigation'
import Pagination from '@/components/Admin/Pagination'
import { MessageStore, NavStore } from '@/src/zustand/msgStore'
import Aside from '@/components/Admin/Aside'
import { Transaction } from '@/src/interface/team/interface'

const Transactions: React.FC = () => {
  const url = '/transactions/'
  const {
    getItems,
    deleteItem,
    count,
    updateItem,
    results,
    toggleAllSelected,
    toggleChecked,
    isAllChecked,
    loading,
    toggleActive,
    postItem,
    selectedItems,
    reshuffleResults,
  } = TransactionStore()
  const [currentPage, setCurrentPage] = useState(1)
  const [page_size] = useState(20)
  const [sort] = useState('-dateCreated')
  const { pat } = NavStore()
  const prevPage = useRef(currentPage)
  const { setMessage } = MessageStore()
  const pathname = usePathname()

  useEffect(() => {
    reshuffleResults()
  }, [pathname])

  useEffect(() => {
    reshuffleResults()

    const params = `?limit=${page_size}&page=${currentPage}&sort=${sort}&status=1`
    getItems(`${url}${params}`, setMessage)
    prevPage.current = currentPage
  }, [currentPage])

  const DeleteItem = async (id: number) => {
    await deleteItem(`${url}/?id=${id}`, setMessage)
  }

  const DeleteMany = async () => {
    const form = {
      transactions: selectedItems,
    }
    postItem(`${url}delete/?sort=${sort}&status=1`, form, setMessage)
  }

  const approveTrx = async (item: Transaction) => {
    const form = {
      id: item.id,
    }
    updateItem(`${url}?id=${item.id}`, form, setMessage)
  }

  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Transactions</div>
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
                            <div
                              className={`check_box mx-3 ${
                                item.isChecked ? 'active' : ''
                              }`}
                              onClick={() => toggleChecked(index)}
                            >
                              {item.isChecked && (
                                <i className="bi bi-check text-[10px] text-[var(--primary-text)]"></i>
                              )}
                            </div>
                            <i
                              onClick={() => toggleActive(index)}
                              className="bi bi-three-dots-vertical text-lg cursor-pointer"
                            ></i>
                          </div>
                          {item.isActive && (
                            <div className="table_options">
                              <span
                                onClick={() => toggleActive(index)}
                                className="more_close "
                              >
                                X
                              </span>
                              <Link
                                className="table_options_items"
                                href={`/admin/transactions/create-transaction?id=${item.id}`}
                              >
                                Edit Transaction
                              </Link>
                              <div
                                onClick={() => DeleteItem(item.id)}
                                className="table_options_items"
                              >
                                Delete Transaction
                              </div>
                            </div>
                          )}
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
                          {Number(item.status) === 1 ? (
                            <div className="custom_btn">Approved</div>
                          ) : (
                            <div
                              onClick={() => approveTrx(item)}
                              className="custom_btn line"
                            >
                              Draft
                            </div>
                          )}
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
                    <button
                      className="custom_btn line mr-4"
                      onClick={toggleAllSelected}
                    >
                      <div
                        className={`check_box mr-3 ${
                          isAllChecked ? 'active' : ''
                        }`}
                      >
                        {isAllChecked && (
                          <i className="bi bi-check2 text-[10px] text-[var(--primary-text)]"></i>
                        )}
                      </div>{' '}
                      Select
                    </button>

                    <i
                      onClick={DeleteMany}
                      className="bi bi-trash tb_icon mr-4"
                    ></i>
                    <Link
                      href={`/admin/transactions/create-transaction`}
                      className="custom_btn sm:ml-auto"
                    >
                      Create Transaction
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

export default Transactions
