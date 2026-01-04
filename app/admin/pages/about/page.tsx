'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import AboutStore from '@/src/zustand/team/About'
import { usePathname } from 'next/navigation'
import Pagination from '@/components/Admin/Pagination'
import { MessageStore } from '@/src/zustand/msgStore'
import Aside from '@/components/Admin/Aside'
import { NavStore } from '@/src/zustand/msgStore'
import { formatDateToDDMMYY } from '@/lib/helpers'

const Abouts: React.FC = () => {
  const url = '/about/'
  const {
    getAbouts,
    deleteItem,
    count,
    aboutResults,
    toggleAllSelected,
    toggleChecked,
    isAllChecked,
    loading,
    toggleActive,
    reshuffleResults,
  } = AboutStore()
  const [currentPage, setCurrentPage] = useState(1)
  const [page_size] = useState(10)
  const [sort] = useState('-time')
  const prevPage = useRef(currentPage)
  const { setMessage } = MessageStore()
  const pathname = usePathname()
  const { pat } = NavStore()

  useEffect(() => {
    reshuffleResults()
  }, [pathname])

  useEffect(() => {
    reshuffleResults()

    if (aboutResults.length === 0 || currentPage !== prevPage.current) {
      const params = `?limit=${page_size}&page=${currentPage}&sort=${sort}`
      getAbouts(`${url}${params}`, setMessage)
    }
    prevPage.current = currentPage
  }, [getAbouts, aboutResults.length, currentPage])

  const DeleteItem = async (id: number) => {
    await deleteItem(`${url}?id=${id}`, setMessage)
  }

  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Abouts</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <div className="w-full stat_card">
              <div className="overflow-auto mb-4">
                <table className="w-full min-w-[600px] ">
                  <thead>
                    <tr>
                      <th>S/N</th>
                      <th>Banner</th>
                      <th>Title</th>
                      <th>Type</th>
                      <th>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {aboutResults.map((item, index) => (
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
                                href={`/admin/pages/about/create-about?id=${item.id}`}
                              >
                                Edit About
                              </Link>
                              <div
                                onClick={() => DeleteItem(item.id)}
                                className="table_options_items"
                              >
                                Delete About
                              </div>
                            </div>
                          )}
                        </td>
                        <td>
                          <div className="w-[120px] h-14  overflow-hidden">
                            {item.banner ? (
                              <Image
                                loader={() => `${pat}/uploads/${item.banner}`}
                                style={{ height: '100%', width: '100%' }}
                                src={`${pat}/uploads/${item.banner}`}
                                loading="lazy"
                                sizes="100vw"
                                className="object-cover"
                                width={0}
                                height={0}
                                alt="Kevin Rose"
                              />
                            ) : (
                              <div>Not Available</div>
                            )}
                          </div>
                        </td>
                        <td>{item.title}</td>
                        <td>{item.aboutType} </td>
                        <td>{formatDateToDDMMYY(Number(item.time))}</td>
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

                    <i className="bi bi-trash tb_icon mr-4"></i>
                    <Link
                      href={`/admin/pages/about/create-about`}
                      className="custom_btn sm:ml-auto"
                    >
                      Create About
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

export default Abouts
