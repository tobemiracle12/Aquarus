"use client";
import Image from "next/image";
import { formatMoney } from "@/lib/helpers";
import WalletStore from "@/src/zustand/team/Wallet";
import { NavStore } from "@/src/zustand/msgStore";

const Wallets: React.FC = () => {
  const { walletResults, toggleActive, toggleChecked } = WalletStore();
  const { pat } = NavStore();

  return (
    <>
      <div className="grid grid-cols-1 xs:grid-cols-2 xl:grid-cols-3 gap-4 mb-10">
        {walletResults.map((item, index) => (
          <div
            key={index}
            onMouseEnter={() => toggleActive(index)}
            onMouseLeave={() => toggleActive(index)}
            onClick={() => toggleChecked(index)}
            className={` rounded-[10px] py-3 px-3 border ${
              item.isActive || item.isChecked
                ? `border-[var(--custom)] bg-custom text-white`
                : `border-[var(--border)] bg-[var(--primary)] text-[var(--primary-text)]`
            } cursor-pointer`}
          >
            <div className="flex justify-between">
              <div>
                <div className="text-[18px] mb-1">{item.walletName} </div>
                <div className="text-[22px] font-semibold">
                  {formatMoney(Number(item.balance))}
                </div>
              </div>
              <div className="w-8 h-8 ">
                <Image
                  loader={() => `${pat}/uploads/${item.picture}`}
                  style={{ height: "100%", width: "100%" }}
                  src={`${pat}/uploads/${item.picture}`}
                  loading="lazy"
                  sizes="100vw"
                  className="w-6 h-auto"
                  width={0}
                  height={0}
                  alt="company"
                />
              </div>
            </div>
            <div className="flex items-center">
              <div className="flex items-center text-[var(--success)] mr-3">
                <i className="bi bi-caret-up-fill mr-2"></i> +5%
              </div>
              Latest Increase
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Wallets;
