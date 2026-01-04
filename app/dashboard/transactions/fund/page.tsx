"use client";
import Aside from "@/components/Dashboard/Aside";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import TransactionStore from "@/src/zustand/team/Transaction";
import { MessageStore } from "@/src/zustand/msgStore";
import { validateInputs } from "@/lib/validation";
import { appendForm } from "@/lib/helpers";
import { useAuthStore } from "@/src/zustand/authStore";
import Wallets from "@/components/Dashboard/Wallets";
import WalletStore from "@/src/zustand/team/Wallet";
import { Currency, Wallet } from "@/src/interface/team/interface";
import { useRouter } from "next/navigation";
import { QRCodeCanvas } from "qrcode.react";
import { Get } from "@/lib/api";

const FundWallet: React.FC = () => {
  const router = useRouter();
  const [wallet, setWallet] = useState<Wallet>();
  const [address, setAddress] = useState("");
  const [copied, setCopied] = useState(false);
  const { walletResults } = WalletStore();
  const { formData, setForm, loading, postItem } = TransactionStore();
  const { setMessage } = MessageStore();
  const { user } = useAuthStore();
  const url = "/transactions";
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const item = walletResults.find((e) => e.isChecked);
    setWallet(item);
    setForm(`walletName`, item?.walletName);
    setForm(`walletId`, item?.id);
    setForm(`symbol`, item?.symbol);
    setForm(`picture`, item?.picture);
  }, [walletResults]);

  const findCurrency = async (wallet: Wallet) => {
    const response = await Get(`/currency/?id=${wallet.currencyId}`);
    const data = response.data;
    const currency = data as unknown as Currency;
    setAddress(currency.address);
  };

  useEffect(() => {
    if (wallet) {
      findCurrency(wallet);
    }
  }, [wallet]);

  const move = () => {
    router.push(`/dashboard`);
  };

  const handleCopy = () => {
    if (inputRef.current) {
      navigator.clipboard.writeText(inputRef.current.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const observe = () => {};

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm(name as keyof typeof formData, value);
  };

  const handleSubmit = async () => {
    if (!wallet) {
      setMessage("Please select wallet to continue.", false);
      return;
    }

    if (formData.amount < 50) {
      setMessage("Sorry, minimum funding amount is $50.", false);
      return;
    }

    const inputsToValidate = [
      {
        name: "walletName",
        value: formData.walletName,
        rules: { blank: true },
        field: "Wallet name field",
      },
      {
        name: "walletId",
        value: formData.walletId,
        rules: { blank: true },
        field: "Wallet ID field",
      },
      {
        name: "symbol",
        value: formData.symbol,
        rules: { blank: true },
        field: "Symbol field",
      },
      {
        name: "picture",
        value: formData.picture,
        rules: { blank: false, maxSize: 3 },
        field: "Picture file",
      },
      {
        name: "amount",
        value: formData.amount,
        rules: { blank: true },
        field: "Amount",
      },
      {
        name: "username",
        value: String(user?.username),
        rules: { blank: true, minLength: 2 },
        field: "Username",
      },
      {
        name: "transactionType",
        value: "Top",
        rules: { blank: true, minLength: 2 },
        field: "Transaction type",
      },
      {
        name: "fromBalance",
        value: false,
        rules: { blank: false },
        field: "Source of fund",
      },
      {
        name: "status",
        value: false,
        rules: { blank: false },
        field: "Status",
      },

      {
        name: "time",
        value: new Date().getTime(),
        rules: { blank: true, minLength: 2 },
        field: "Time",
      },

      {
        name: "userId",
        value: Number(user?.id),
        rules: { blank: false },
        field: "User ID",
      },
    ];

    const { messages } = validateInputs(inputsToValidate);
    const getFirstNonEmptyMessage = (
      messages: Record<string, string>
    ): string | null => {
      for (const key in messages) {
        if (messages[key].trim() !== "") {
          return messages[key];
        }
      }
      return null;
    };

    const firstNonEmptyMessage = getFirstNonEmptyMessage(messages);
    if (firstNonEmptyMessage) {
      setMessage(firstNonEmptyMessage, false);
      return;
    }

    const data = appendForm(inputsToValidate);
    await postItem(url, data, setMessage, move);
  };

  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Fund Wallet</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            Select wallet you want to fund
            <Wallets />
            {address && (
              <div className="flex flex-col items-center">
                <div className="stat_card">
                  {address && <QRCodeCanvas value={address} size={200} />}
                </div>

                <div className="relative stat_card w-full max-w-[320px] flex items-center">
                  {address !== "" && (
                    <input
                      ref={inputRef}
                      className="form_input w-full mr-3 p-2 border rounded"
                      type="text"
                      value={address}
                      onChange={observe}
                      placeholder="Enter text..."
                    />
                  )}
                  <i
                    className="bi bi-clipboard text-2xl text-[var(--custom)] cursor-pointer"
                    onClick={handleCopy}
                  ></i>
                  {copied && (
                    <div
                      className={`absolute bg-black text-[var(--custom)]  right-0  text-sm px-2 py-1 rounded animate-fadeOut z-30`}
                    >
                      Copied!
                    </div>
                  )}
                </div>
              </div>
            )}
            <div className="w-full stat_card mb-5">
              <div className="flex justify-center">
                <div className="grid-2 grid-lay w-full">
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Amount
                    </label>
                    <input
                      className="form_input"
                      type="number"
                      name="amount"
                      value={formData.amount}
                      placeholder="Enter amount "
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="flex flex-col relative">
                    <label className="label" htmlFor="">
                      Selected Wallet
                    </label>
                    <div className="form_input cursor-pointer">
                      {wallet ? wallet?.walletName : "No selected wallet"}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                {loading ? (
                  <div className="custom_btn ">
                    <i className="bi bi-opencollective spin text-lg mr-3 animate-spin"></i>
                    Processing...
                  </div>
                ) : (
                  <>
                    {" "}
                    <div className="flex justify-between w-full">
                      <div className="custom_btn" onClick={handleSubmit}>
                        Submit
                      </div>

                      <Link
                        href={`/dashboard/transactions`}
                        className="custom_btn ml-auto"
                      >
                        Transactions
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
          <Aside />
        </div>
      </div>
    </>
  );
};

export default FundWallet;
