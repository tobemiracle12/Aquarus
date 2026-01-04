"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import EmailStore from "@/src/zustand/team/Email";
import { usePathname } from "next/navigation";
import Pagination from "@/components/Admin/Pagination";
import { MessageStore } from "@/src/zustand/msgStore";
import Aside from "@/components/Admin/Aside";

const Emails: React.FC = () => {
  const url = "/emails/";
  const {
    getEmailItems,
    deleteItem,
    count,
    emailResults,
    toggleAllSelected,
    toggleChecked,
    isAllChecked,
    loading,
    toggleActive,
    reshuffleResults,
  } = EmailStore();
  const [currentPage, setCurrentPage] = useState(1);
  const [page_size] = useState(20);
  const [sort] = useState("-time");
  const prevPage = useRef(currentPage);
  const { setMessage } = MessageStore();
  const pathname = usePathname();

  useEffect(() => {
    reshuffleResults();
  }, [pathname]);

  useEffect(() => {
    reshuffleResults();

    if (emailResults.length === 0 || currentPage !== prevPage.current) {
      const params = `?limit=${page_size}&page=${currentPage}&sort=${sort}`;
      getEmailItems(`${url}${params}`, setMessage);
    }
    prevPage.current = currentPage;
  }, [getEmailItems, emailResults.length, currentPage]);

  const DeleteItem = async (id: number) => {
    await deleteItem(`${url}/?id=${id}`, setMessage);
  };

  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Emails</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <div className="w-full stat_card">
              <div className="overflow-auto mb-4">
                <table className="custom_table">
                  <thead>
                    <tr>
                      <th>S/N</th>
                      <th>Picture</th>
                      <th>Name</th>
                      <th>Title</th>
                      <th>Greetings</th>
                    </tr>
                  </thead>
                  <tbody>
                    {emailResults.map((item, index) => (
                      <tr
                        key={index}
                        className={`${
                          index % 2 === 1 ? "bg-[var(--secondary)]" : ""
                        }`}
                      >
                        <td className="relative">
                          <div className="flex items-center">
                            {(currentPage - 1) * page_size + index + 1}
                            <div
                              className={`check_box mx-3 ${
                                item.isChecked ? "active" : ""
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
                                href={`/admin/settings/emails/create-email?id=${item.id}`}
                              >
                                Edit Email
                              </Link>
                              <div
                                onClick={() => DeleteItem(item.id)}
                                className="table_options_items"
                              >
                                Delete Email
                              </div>
                            </div>
                          )}
                        </td>
                        <td>
                          {item.picture ? (
                            <Image
                              alt={`email of ${item.picture}`}
                              src={String(item.picture)}
                              width={0}
                              sizes="100vw"
                              height={0}
                              style={{ width: "50px", height: "auto" }}
                            />
                          ) : (
                            <span>No picture available</span>
                          )}
                        </td>
                        <td>{item.name}</td>
                        <td>{item.title}</td>
                        <td>{item.greetings}</td>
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
                          isAllChecked ? "active" : ""
                        }`}
                      >
                        {isAllChecked && (
                          <i className="bi bi-check2 text-[10px] text-[var(--primary-text)]"></i>
                        )}
                      </div>{" "}
                      Select
                    </button>

                    <i className="bi bi-trash tb_icon mr-4"></i>
                    <Link
                      href={`/admin/settings/emails/create-email`}
                      className="custom_btn sm:ml-auto"
                    >
                      Create Email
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
  );
};

export default Emails;
