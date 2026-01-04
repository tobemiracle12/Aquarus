"use client";
import { useState, useEffect, useRef } from "react";
import NotificationStore from "@/src/zustand/team/Notification";
import { formatDate } from "@/lib/helpers";
import { usePathname } from "next/navigation";
import Pagination from "@/components/Admin/Pagination";
import { MessageStore } from "@/src/zustand/msgStore";
import Aside from "@/components/Dashboard/Aside";
import { useAuthStore } from "@/src/zustand/authStore";

const Notifications: React.FC = () => {
  const url = "/notifications/";
  const {
    getItems,
    deleteItem,
    postItem,
    count,
    results,
    toggleAllSelected,
    toggleChecked,
    selectedItems,
    isAllChecked,
    loading,
    toggleActive,
    reshuffleResults,
  } = NotificationStore();
  const [currentPage, setCurrentPage] = useState(1);
  const [page_size] = useState(20);
  const [sort] = useState("-time");
  const prevPage = useRef(currentPage);
  const { setMessage } = MessageStore();
  const pathname = usePathname();
  const { user } = useAuthStore();

  useEffect(() => {
    reshuffleResults();
  }, [pathname]);

  useEffect(() => {
    const params = `?limit=${page_size}&page=${currentPage}&sort=${sort}&username=${user?.username}`;
    getItems(`${url}${params}`, setMessage);
    prevPage.current = currentPage;
  }, [currentPage, user]);

  const massDelete = async () => {
    if (selectedItems.length === 0) {
      setMessage("Please select at least on notification to continue", false);
      return;
    }
    const form = new FormData();
    form.append("notifications", JSON.stringify(selectedItems));
    await postItem(
      `${url}mass-delete/?sort=${sort}&limit=${page_size}&page=${currentPage}`,
      form,
      setMessage
    );
  };

  const DeleteItem = async (id: number) => {
    await deleteItem(`${url}/?id=${id}`, setMessage);
  };

  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Notifications</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <div className="w-full stat_card">
              <div className="overflow-auto mb-4">
                <table className="w-full min-w-[600px] ">
                  <thead>
                    <tr>
                      <th>S/N</th>
                      <th>Message</th>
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

                              <div
                                onClick={() => DeleteItem(item.id)}
                                className="table_options_items"
                              >
                                Delete Notification
                              </div>
                            </div>
                          )}
                        </td>
                        <td>
                          <div>
                            <div
                              dangerouslySetInnerHTML={{
                                __html: item.content,
                              }}
                            ></div>
                            <div>{formatDate(Number(item.time) * 1000)}</div>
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

                    <i
                      onClick={massDelete}
                      className="bi bi-trash tb_icon mr-4"
                    ></i>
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

export default Notifications;
