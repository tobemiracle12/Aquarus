"use client";
import PieChart from "@/components/Admin/PieChart";
import Link from "next/link";
import Referral from "./Referral";
import { useEffect, useState } from "react";
import WalletStore from "@/src/zustand/team/Wallet";

const Aside: React.FC = () => {
  const { walletResults } = WalletStore();
  const [deposit, setDepopsit] = useState(0);
  const [withdrawal, setWithdrawal] = useState(0);

  useEffect(() => {
    let active = 0;
    let withdraw = 0;
    for (let i = 0; i < walletResults.length; i++) {
      const el = walletResults[i];
      active = active + Number(el.totalDeposit);
      withdraw = withdraw + Number(el.totalWithdrawal);
    }
    setDepopsit(active);
    setWithdrawal(withdraw);
  }, [walletResults]);

  return (
    <>
      <div className="min-w-[300px] w-full xl:w-[300px] ">
        <Referral />
        <div className="flex justify-around mb-3 w-full">
          <Link
            href={`/dashboard/transactions/fund`}
            className="custom_btn mx-1"
          >
            Top Up
          </Link>
          <Link
            href={`/dashboard/transactions/deposit`}
            className="custom_btn mx-1"
          >
            Deposit
          </Link>
          <Link
            href={`/dashboard/transactions/withdraw`}
            className="custom_btn mx-1"
          >
            Withdraw
          </Link>
        </div>
        <PieChart deposits={deposit} withdrawals={withdrawal} />
      </div>
    </>
  );
};

export default Aside;
