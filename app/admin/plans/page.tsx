"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import PlanStore from "@/src/zustand/team/Plan";
import { formatMoney } from "@/lib/helpers";
import { usePathname } from "next/navigation";
import Pagination from "@/components/Admin/Pagination";
import { MessageStore } from "@/src/zustand/msgStore";
import Aside from "@/components/Admin/Aside";

const Plans: React.FC = () => {
  const url = "/plans/";
  const {
    getPlans,
    deleteItem,
    count,
    planResults,
    toggleAllSelected,
    toggleChecked,
    isAllChecked,
    loading,
    toggleActive,
    reshuffleResults,
  } = PlanStore();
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

    if (planResults.length === 0 || currentPage !== prevPage.current) {
      const params = `?limit=${page_size}&page=${currentPage}&sort=${sort}`;
      getPlans(`${url}${params}`, setMessage);
    }
    prevPage.current = currentPage;
  }, [currentPage]);

  const DeleteItem = async (id: number) => {
    await deleteItem(`${url}/?id=${id}`, setMessage);
  };

  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Plans</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <div className="w-full stat_card">
              <div className="overflow-auto mb-4">
                <table className="w-full min-w-[600px] ">
                  <thead>
                    <tr>
                      <th>S/N</th>
                      <th>Plan</th>
                      <th>Duration</th>
                      <th>Minimum</th>
                      <th>Maximum</th>
                      <th>Commission</th>
                      <th>Percentage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {planResults.map((item, index) => (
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
                              <Link
                                className="table_options_items"
                                href={`/admin/plans/create-plan?id=${item.id}`}
                              >
                                Edit Plan
                              </Link>
                              <div
                                onClick={() => DeleteItem(item.id)}
                                className="table_options_items"
                              >
                                Delete Plan
                              </div>
                            </div>
                          )}
                        </td>
                        <td>{item.planName}</td>
                        <td>{item.planDuration} Days</td>
                        <td>{formatMoney(Number(item.planMinimum))}</td>
                        <td>
                          {item.planMaximum === 0
                            ? "Unlimited"
                            : formatMoney(Number(item.planMaximum))}
                        </td>
                        <td>{formatMoney(Number(item.referralCommission))}</td>
                        <td>{item.planPercentage}%</td>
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
                      href={`/admin/plans/create-plan`}
                      className="custom_btn sm:ml-auto"
                    >
                      Create Plan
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

export default Plans;
