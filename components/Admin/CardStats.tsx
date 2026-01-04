"use client";

import { formatMoney } from "@/lib/helpers";
import { MessageStore } from "@/src/zustand/msgStore";
import CurrencyStore from "@/src/zustand/team/Currency";
import { useEffect, useState } from "react";
import UserStore from "@/src/zustand/team/User";

const CardStats: React.FC = () => {
  const { currencies, getCurrencies } = CurrencyStore();
  const [activeDeposits, setActiveDeposits] = useState(0);
  const [pend, setPend] = useState(0);
  const { setMessage } = MessageStore();
  const { count } = UserStore();
  useEffect(() => {
    getCurrencies("/currency/", setMessage);
  }, []);

  useEffect(() => {
    let active = 0;
    let pend = 0;
    for (let i = 0; i < currencies.length; i++) {
      const el = currencies[i];
      active = active + Number(el.activeDeposit);
      pend = pend + Number(el.pendingWithdrawal);
    }
    setActiveDeposits(active);
    setPend(pend);
  }, [currencies]);
  return (
    <>
      <div className="grid grid-cols-1 xs:grid-cols-2 xl:grid-cols-3 gap-4 mb-5">
        <div className="card_stat">
          <div className="flex justify-between">
            <div>
              <div className="text-[18px] mb-1">Total Users</div>
              <div className="text-[22px] text-[var(--primary-text)] font-semibold">
                {formatMoney(count, "")}
              </div>
            </div>
            <div className="rounded-full bg-[var(--custom)] flex justify-center items-center w-12 h-12 text-[var(--primary-text)]">
              <i className="bi bi-people text-xl font-bold"></i>
            </div>
          </div>
          <div className="flex items-center">
            <div className="flex items-center text-[var(--success)] mr-3">
              <i className="bi bi-caret-up-fill mr-2"></i> +500
            </div>
            Total registered users
          </div>
        </div>
        <div className="card_stat">
          <div className="flex justify-between">
            <div>
              <div className="text-[18px] mb-1">Active Deposits</div>
              <div className="text-[22px] text-[var(--primary-text)] font-semibold">
                {formatMoney(activeDeposits)}
              </div>
            </div>
            <div className="rounded-full bg-[var(--success)] flex justify-center items-center w-12 h-12 text-[var(--primary-text)]">
              <i className="bi bi-coin text-xl font-bold"></i>
            </div>
          </div>
          <div className="flex items-center">
            <div className="flex items-center text-[var(--success)] mr-3">
              <i className="bi bi-caret-up-fill mr-2"></i> +5%
            </div>
            Total active deposits
          </div>
        </div>
        <div className="card_stat">
          <div className="flex justify-between">
            <div>
              <div className="text-[18px] mb-1">Pending Withdrawal</div>
              <div className="text-[22px] text-[var(--primary-text)] font-semibold">
                {formatMoney(pend)}
              </div>
            </div>
            <div className="rounded-full bg-[var(--blood)] flex justify-center items-center w-12 h-12 text-[var(--primary-text)]">
              <i className="bi bi-cash-coin text-xl font-bold"></i>
            </div>
          </div>
          <div className="flex items-center">
            <div className="flex items-center text-[var(--success)] mr-3">
              <i className="bi bi-caret-up-fill mr-2"></i> +5%
            </div>
            Total pending withdrawal
          </div>
        </div>
      </div>
    </>
  );
};

export default CardStats;
