'use client'
import Link from 'next/link'
import Image from 'next/image'
import Aside from '@/components/Admin/Aside'
import { useState, useEffect } from 'react'
import UserStore from '@/src/zustand/team/User'
import EmailStore from '@/src/zustand/team/Email'
import { formatMoney, formatTimeTo12Hour, formatDate } from '@/lib/helpers'
import Pagination from '@/components/Admin/Pagination'
import { MessageStore } from '@/src/zustand/msgStore'
import { Email } from '@/src/interface/team/interface'
import { NavStore } from '@/src/zustand/msgStore'

const Users: React.FC = () => {
  const [isEmail, setEmail] = useState(false)
  const [email, selectEmailText] = useState('Select Email')
  const [emailName, setEmailName] = useState('')
  const url = '/users/'
  const {
    getUsers,
    count,
    results,
    toggleAllSelected,
    toggleChecked,
    isAllChecked,
    loading,
    toggleActive,
    reshuffleResults,
    deleteItem,
    selectedItems,
    postItem,
  } = UserStore()
  const { emailResults } = EmailStore()
  const [currentPage, setCurrentPage] = useState(1)
  const [page_size] = useState(20)
  const [sort] = useState('-dateCreated')
  const { setMessage } = MessageStore()
  const { pat } = NavStore()

  useEffect(() => {
    reshuffleResults()
    const params = `?limit=${page_size}&page=${currentPage}&sort=${sort}`
    getUsers(`${url}${params}`, setMessage)
  }, [currentPage])

  const selectEmail = (email: Email) => {
    selectEmailText(email.title)
    setEmailName(email.name)
    setEmail(false)
  }

  const DeleteItem = async (id: number) => {
    await deleteItem(`${url}/?id=${id}`, setMessage)
  }

  const suspendUser = async (id: number) => {
    const form = new FormData()
    form.append('suspended', 'suspended')
    await postItem(
      `${url}/?id=${id}&sort=${sort}&limit=${page_size}&page=${currentPage}`,
      form,
      setMessage
    )
  }

  const massDelete = async () => {
    if (selectedItems.length === 0) {
      setMessage('Please select at least on user to continue', false)
      return
    }
    const form = new FormData()
    form.append('users', JSON.stringify(selectedItems))
    await postItem(
      `${url}mass-delete/?sort=${sort}&limit=${page_size}&page=${currentPage}`,
      form,
      setMessage
    )
  }

  const sendEmail = async () => {
    if (selectedItems.length === 0) {
      setMessage('Please select at least on user to continue', false)
      return
    }
    if (emailName === '') {
      setMessage('Please select an email to send', false)
      return
    }
    const form = new FormData()
    form.append('users', JSON.stringify(selectedItems))
    form.append('email', emailName)
    await postItem(
      `emails/users/?sort=${sort}&limit=${page_size}&page=${currentPage}`,
      form,
      setMessage
    )
  }

  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Users</div>
        <div className="layout_wrap">
          <div className="layout_sib sm:mb-0 mb-5">
            <div className="w-full stat_card">
              <div className="overflow-auto mb-4">
                <table className="custom_table">
                  <thead>
                    <tr>
                      <th>S/N</th>
                      <th>Picture</th>
                      <th>Username</th>
                      <th>Email</th>
                      <th>Balance</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((item, index) => (
                      <tr key={index}>
                        <td className="relative">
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
                                href={`/admin/users/create-user?id=${item.id}&username=${item.username}`}
                              >
                                Edit User
                              </Link>
                              <Link
                                className="table_options_items"
                                href={`/admin/transactions/create-transaction?userId=${item.id}&username=${item.username}`}
                              >
                                Create Transaction
                              </Link>
                              <div
                                onClick={() => suspendUser(item.id)}
                                className="table_options_items"
                              >
                                {item.suspended === `1`
                                  ? `Permit User`
                                  : `Suspend User`}
                              </div>
                              <div
                                onClick={() => DeleteItem(item.id)}
                                className="table_options_items"
                              >
                                Delete User
                              </div>
                            </div>
                          )}
                        </td>
                        <td>
                          <div className="w-14 h-14 rounded-full overflow-hidden">
                            {item.picture ? (
                              <Image
                                loader={() => `${pat}/uploads/${item.picture}`}
                                style={{ height: '100%', width: '100%' }}
                                src={`${pat}/${item.picture}`}
                                loading="lazy"
                                sizes="100vw"
                                className="object-cover"
                                width={0}
                                height={0}
                                alt="Kevin Rose"
                              />
                            ) : (
                              <Image
                                loader={() => `/images/avatar.jpg`}
                                style={{ height: '100%', width: '100%' }}
                                src="/images/avatar.jpg"
                                loading="lazy"
                                sizes="100vw"
                                className="object-cover"
                                width={0}
                                height={0}
                                alt="Kevin Rose"
                              />
                            )}
                          </div>
                        </td>
                        <td
                          className={`${
                            item.suspended === '1' ? 'text-red-500' : ''
                          }`}
                        >
                          <Link
                            href={`/admin/users/create-user?username=${item.username}&id=${item.id}`}
                          >
                            {item.username}
                          </Link>
                        </td>
                        <td>{item.email}</td>
                        <td>{formatMoney(item.totalBalance)}</td>
                        <td>
                          {item.dateCreated && (
                            <div>
                              {formatTimeTo12Hour(Number(item?.dateCreated))}
                              <br /> {formatDate(Number(item?.dateCreated))}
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
                      onClick={massDelete}
                      className="bi bi-trash tb_icon mr-4"
                    ></i>
                    <i className="bi bi-ban tb_icon mr-4"></i>

                    <div className="relative mr-4">
                      <div
                        onClick={() => setEmail((e) => !e)}
                        className="flex py-2 rounded-[5px] cursor-pointer justify-between px-3 bg-[var(--secondary)]"
                      >
                        {email}
                        <i
                          className={`bi bi-caret-down-fill transition ml-3 ${
                            isEmail ? 'rotate-180' : ''
                          }`}
                        ></i>
                      </div>

                      {isEmail && emailResults.length > 0 && (
                        <div className="drop_list">
                          {emailResults.map((item, index) => (
                            <div
                              onClick={() => selectEmail(item)}
                              key={index}
                              className="drop_list_item"
                            >
                              {item.title}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <i
                      onClick={sendEmail}
                      className="bi bi-envelope tb_icon mr-2"
                    ></i>
                    <Link
                      href={`/admin/users/create-user`}
                      className="custom_btn sm:ml-auto"
                    >
                      <i className="bi bi-person-plus mr-2"></i>
                      Create User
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

export default Users
