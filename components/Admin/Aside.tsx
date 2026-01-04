"use client";
import PieChart from "@/components/Admin/PieChart";
import { useEffect, useState } from "react";
import CurrencyStore from "@/src/zustand/team/Currency";
import { MessageStore } from "@/src/zustand/msgStore";

const Aside: React.FC = () => {
  const { getCurrencies, currencies } = CurrencyStore();
  const { setMessage } = MessageStore();
  const [deposit, setDepopsit] = useState(0);
  const [withdrawal, setWithdrawal] = useState(0);

  useEffect(() => {
    getCurrencies("/currency", setMessage);
  }, []);

  useEffect(() => {
    let active = 0;
    let pend = 0;
    for (let i = 0; i < currencies.length; i++) {
      const el = currencies[i];
      active = active + Number(el.totalDeposit);
      pend = pend + Number(el.totalWithdrawal);
    }
    setDepopsit(active);
    setWithdrawal(pend);
  }, [currencies]);
  return (
    <>
      <div className="min-w-[300px] w-full xl:w-[300px] ">
        <PieChart deposits={deposit} withdrawals={withdrawal} />
      </div>
    </>
  );
};

export default Aside;
