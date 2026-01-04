"use client";

import Aside from "@/components/Admin/Aside";
import CardStats from "@/components/Admin/CardStats";
import CurrencyBalanceChart from "@/components/Admin/LineChart";
import CurrencyStore from "@/src/zustand/team/Currency";

const Admin: React.FC = () => {
  const { currencies } = CurrencyStore();

  return (
    <>
      <div className="layout_body">
        <div className="mb-3 page_title">Admin Dashboard</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <CardStats />
            <CurrencyBalanceChart currencies={currencies} />
          </div>
          <Aside />
        </div>
      </div>
    </>
  );
};

export default Admin;
