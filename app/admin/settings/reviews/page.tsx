"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import ReviewStore from "@/src/zustand/team/Review";
import { formatTimeTo12Hour, formatDate } from "@/lib/helpers";
import Pagination from "@/components/Admin/Pagination";
import { MessageStore, NavStore } from "@/src/zustand/msgStore";
import Aside from "@/components/Admin/Aside";
import { Review } from "@/src/interface/team/interface";

const Reviews: React.FC = () => {
  const url = "/reviews";
  const {
    getReviews,
    deleteItem,
    updateItem,
    count,
    reviews,
    toggleAllSelected,
    toggleChecked,
    isAllChecked,
    loading,
    toggleActive,
    reshuffleResults,
  } = ReviewStore();
  const [currentPage, setCurrentPage] = useState(1);
  const [page_size] = useState(20);
  const [sort] = useState("-time");
  const prevPage = useRef(currentPage);
  const { setMessage } = MessageStore();
  const { pat } = NavStore();

  useEffect(() => {
    reshuffleResults();

    if (reviews.length === 0 || currentPage !== prevPage.current) {
      const params = `?limit=${page_size}&page=${currentPage}&sort=${sort}`;
      getReviews(`${url}${params}`, setMessage);
    }
    prevPage.current = currentPage;
  }, [currentPage]);

  const DeleteItem = async (id: number) => {
    await deleteItem(`${url}/?id=${id}`, setMessage);
  };

  const approveTrx = async (item: Review) => {
    const form = {
      id: item.id,
      status: item.status === 1 ? 0 : 1,
    };
    updateItem(`${url}?id=${item.id}`, form, setMessage);
  };

  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Reviews</div>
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
                      <th>Country</th>
                      <th>Review</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reviews.map((item, index) => (
                      <tr key={index}>
                        <td className=" relative">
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
                                href={`/admin/settings/reviews/create-review/?id=${item.id}`}
                                className="table_options_items"
                              >
                                Edit Review
                              </Link>
                              <div
                                onClick={() => DeleteItem(item.id)}
                                className="table_options_items"
                              >
                                Delete Review
                              </div>
                            </div>
                          )}
                        </td>
                        <td className="">
                          <div className="flex items-center">
                            <div className="w-6 h-auto mr-5">
                              {item.picture ? (
                                <Image
                                  loader={() =>
                                    `${pat}/uploads/${item.picture}`
                                  }
                                  style={{ height: "100%", width: "100%" }}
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
                                  style={{ height: "100%", width: "100%" }}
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
                          </div>
                        </td>
                        <td>
                          <Link href={`/`}>{item.name}</Link>
                        </td>
                        <td>{item.country}</td>
                        <td>
                          <div
                            dangerouslySetInnerHTML={{
                              __html: item.content,
                            }}
                          ></div>
                        </td>
                        <td>
                          <div>
                            {formatTimeTo12Hour(Number(item.time))}
                            <br /> {formatDate(Number(item.time) * 1000)}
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
                      href={`/admin/settings/reviews/create-review`}
                      className="custom_btn sm:ml-auto"
                    >
                      Create Review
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

export default Reviews;
