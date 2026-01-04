"use client";

import Aside from "@/components/Dashboard/Aside";
import CardStats from "@/components/Dashboard/CardStats";
import TransactionGraph from "@/components/Dashboard/LineChart";
import WalletStore from "@/src/zustand/team/Wallet";

const Admin: React.FC = () => {
  const { walletResults } = WalletStore();

  return (
    <>
      <div className="layout_body">
        <div className="mb-3 page_title"> Dashboard</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <CardStats />
            <TransactionGraph wallets={walletResults} />
          </div>
          <Aside />
        </div>
      </div>
    </>
  );
};

export default Admin;
