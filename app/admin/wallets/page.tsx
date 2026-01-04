"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import CurrencyStore from "@/src/zustand/team/Currency";
import { formatMoney } from "@/lib/helpers";
import { usePathname } from "next/navigation";
import Pagination from "@/components/Admin/Pagination";
import { MessageStore, NavStore } from "@/src/zustand/msgStore";
import Aside from "@/components/Admin/Aside";

const Transactions: React.FC = () => {
  const url = "/currency/";
  const {
    getCurrencies,
    deleteItem,
    count,
    resetForm,
    currencies,
    toggleAllSelected,
    toggleChecked,
    isAllChecked,
    loading,
    toggleActive,
    reshuffleResults,
  } = CurrencyStore();
  const [currentPage, setCurrentPage] = useState(1);
  const [page_size] = useState(5);
  const [sort] = useState("-dateCreated");
  const prevPage = useRef(currentPage);
  const { setMessage } = MessageStore();
  const { pat } = NavStore();
  const pathname = usePathname();

  useEffect(() => {
    reshuffleResults();
    resetForm();
  }, [pathname]);

  useEffect(() => {
    reshuffleResults();

    if (currencies.length === 0 || currentPage !== prevPage.current) {
      const params = `?limit=${page_size}&page=${currentPage}&sort=${sort}`;
      getCurrencies(`${url}${params}`, setMessage);
    }
    prevPage.current = currentPage;
  }, [getCurrencies, currencies.length, currentPage]);

  const DeleteItem = async (id: number) => {
    await deleteItem(`${url}/?id=${id}`, setMessage);
  };

  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Wallets</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <div className="w-full stat_card">
              <div className="overflow-auto mb-4">
                <table className="w-full min-w-[600px] ">
                  <thead>
                    <tr>
                      <th>S/N</th>
                      <th>Picture</th>
                      <th>Name</th>
                      <th>Address</th>
                      <th>Withdrawal</th>
                      <th>Deposit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currencies.map((item, index) => (
                      <tr key={index}>
                        <td className="flex items-center relative">
                          <div className="flex items-center">
                            {(currentPage - 1) * page_size + index + 1}
                            <div
                              className={`check_box mx-3 ${
                                item.isChecked ? "active" : ""
                              }`}
                              onClick={() => toggleChecked(index)}
                            >
                              {item.isChecked && (
                                <i className="bi bi-check check"></i>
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
                                href={`/admin/wallets/create-wallet?id=${item.id}&name=${item.name}`}
                              >
                                Edit Wallet
                              </Link>
                              <div
                                onClick={() => DeleteItem(item.id)}
                                className="table_options_items"
                              >
                                Delete Wallet
                              </div>
                            </div>
                          )}
                        </td>

                        <td>
                          <div className="w-8 h-8 rounded-full overflow-hidden">
                            {item.picture ? (
                              <Image
                                loader={() => `${pat}/uploads/${item.picture}`}
                                style={{ height: "100%", width: "100%" }}
                                src={`${pat}/uploads/${item.picture}`}
                                loading="lazy"
                                sizes="100vw"
                                className="object-cover"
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
                                className="object-cover"
                                width={0}
                                height={0}
                                alt="Kevin Rose"
                              />
                            )}
                          </div>
                        </td>
                        <td>{item.name}</td>
                        <td>
                          <div className="flex line-clamp-1 overflow-ellipsis">
                            {item.address}
                          </div>{" "}
                        </td>
                        <td>{formatMoney(item.pendingWithdrawal)}</td>
                        <td>{formatMoney(item.activeDeposit)}</td>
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
                        {isAllChecked && <i className="bi bi-check check"></i>}
                      </div>{" "}
                      Select
                    </button>

                    <i className="bi bi-trash tb_icon mr-4"></i>

                    <Link
                      href={`/admin/wallets/create-wallet`}
                      className="custom_btn sm:ml-auto"
                    >
                      Create Wallet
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

export default Transactions;
