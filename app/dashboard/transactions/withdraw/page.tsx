"use client";
import Aside from "@/components/Dashboard/Aside";
import Link from "next/link";
import { useState, useEffect } from "react";
import TransactionStore from "@/src/zustand/team/Transaction";
import { MessageStore } from "@/src/zustand/msgStore";
import { validateInputs } from "@/lib/validation";
import { useAuthStore } from "@/src/zustand/authStore";
import Wallets from "@/components/Dashboard/Wallets";
import WalletStore from "@/src/zustand/team/Wallet";
import { Wallet } from "@/src/interface/team/interface";
import { appendForm } from "@/lib/helpers";

const CreateWithdrawal: React.FC = () => {
  const [wallet, setWallet] = useState<Wallet>();
  const { walletResults } = WalletStore();

  const { formData, setForm, loading, postItem } = TransactionStore();
  const { setMessage } = MessageStore();
  const { user } = useAuthStore();
  const url = `/transactions`;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm(name as keyof typeof formData, value);
  };

  useEffect(() => {
    const item = walletResults.find((e) => e.isChecked);
    setWallet(item);
    setForm(`walletName`, item?.walletName);
    setForm(`walletId`, item?.id);
    setForm(`symbol`, item?.symbol);
    setForm(`picture`, item?.picture);
  }, [walletResults]);

  const handleSubmit = async (e: React.FormEvent) => {
    if (!wallet) {
      setMessage("Please select wallet to continue.", false);
      return;
    }

    if (formData.amount === 0) {
      setMessage("Please enter amount to continue.", false);
      return;
    }

    if (Number(wallet.balance) < formData.amount) {
      setMessage(
        `Sorry! Your balance in ${wallet.walletName} wallet is insufficient.`,
        false
      );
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
        value: "Withdrawal",
        rules: { blank: true, minLength: 2 },
        field: "Transaction type",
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

    e.preventDefault();
    const data = appendForm(inputsToValidate);

    await postItem(url, data, setMessage);
  };

  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Make Withdrawal</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            Select from your wallet for withdrawal
            <Wallets />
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

export default CreateWithdrawal;
