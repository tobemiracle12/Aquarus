"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import UserTransaction from "@/src/zustand/team/UserTransaction";
import { formatMoney, formatTimeTo12Hour, formatDate } from "@/lib/helpers";
import { usePathname } from "next/navigation";
import Pagination from "@/components/Admin/Pagination";
import { MessageStore } from "@/src/zustand/msgStore";

const Transactions: React.FC = () => {
  const url = "/transactions/";
  const {
    getItems,
    count,
    results,
    toggleAllSelected,
    toggleChecked,
    isAllChecked,
    loading,
    toggleActive,
    reshuffleResults,
  } = UserTransaction();
  const [currentPage, setCurrentPage] = useState(1);
  const [page_size] = useState(20);
  const [sort] = useState("-dateCreated");
  const [baseURL, setBaseURL] = useState<string | undefined>(undefined);
  const prevPage = useRef(currentPage);
  const { setMessage } = MessageStore();
  const pathname = usePathname();
  const [userId, setUserId] = useState<number | null>(null);
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    setBaseURL(process.env.NEXT_PUBLIC_DEV_API_URL);
    reshuffleResults();
  }, [pathname]);

  useEffect(() => {
    reshuffleResults();
    const query = window.location.search;
    const username = new URLSearchParams(query).get("username");
    const id = new URLSearchParams(query).get("id");

    setUserId(Number(id));
    setUsername(username);
    const params = `?limit=${page_size}&page=${currentPage}&sort=${sort}&username=${username}`;
    getItems(`${url}${params}`, setMessage);
    prevPage.current = currentPage;
  }, [currentPage]);

  // const DeleteItems = async () => {
  //   if (selectedItems.length === 0) {
  //     setMessage("Please select at least one user to delete", false);
  //     return;
  //   }
  //   await massDelete(`${url}mass-delete/`, url, selectedItems, setMessage);
  // };

  // const DeleteItem = async (id: number) => {
  //   await deleteItem(`${url}/?id=${id}`, setMessage);
  // };

  return (
    <>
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
                  </td>
                  <td>
                    <Link href={`/`}>{item.username}</Link>
                  </td>
                  <td>{item.transactionType}</td>
                  <td className="flex items-center">
                    <div className="w-6 h-auto mr-5">
                      {item.picture ? (
                        <Image
                          loader={() => `${baseURL}/uploads/${item.picture}`}
                          style={{ height: "100%", width: "100%" }}
                          src={`/${item.picture}`}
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
                    {item.status ? (
                      <div className="custom_btn">Approved</div>
                    ) : (
                      <div className="custom_btn line">Draft</div>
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
                  className={`check_box mr-3 ${isAllChecked ? "active" : ""}`}
                >
                  {isAllChecked && (
                    <i className="bi bi-check2 text-[10px] text-[var(--primary-text)]"></i>
                  )}
                </div>{" "}
                Select
              </button>

              <i className="bi bi-trash tb_icon mr-4"></i>
              <Link
                href={`/admin/transactions/create-transaction?username=${username}&userId=${userId}`}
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
    </>
  );
};

export default Transactions;
