"use client";
import Aside from "@/components/Admin/Aside";
import Link from "next/link";
import { useState, useEffect } from "react";
import WalletStore from "@/src/zustand/team/Wallet";
import PlanStore from "@/src/zustand/team/Plan";
import TransactionStore from "@/src/zustand/team/Transaction";
import { MessageStore } from "@/src/zustand/msgStore";
import { validateInputs } from "@/lib/validation";
import { appendForm } from "@/lib/helpers";
import { Get } from "@/lib/api";
import { User } from "@/src/interface/team/interface";
import _debounce from "lodash/debounce";
import EmailStore from "@/src/zustand/team/Email";

const CreateTransaction: React.FC = () => {
  const [isTransaction, setTransaction] = useState(false);
  const [isWallet, setWallet] = useState(false);
  const [usernameList, setUsernameList] = useState(false);
  const [isUsername, setIsUsername] = useState(false);
  const [isSource, setIsSource] = useState(false);
  const [transactionType, setTransactionType] = useState("Select Transaction");
  const [newWallet, setNewWallet] = useState("Select Wallet");
  const [email, setEmail] = useState("Select Email");
  const [source, setSource] = useState("Select Source");
  const [walletBalance, setWalletBalance] = useState(0);
  const [emailName, setEmailName] = useState("");
  const [isPlan, setIsPlan] = useState(false);
  const { formData, setForm, loading, updateItem, postItem, resetForm } =
    TransactionStore();
  const { walletResults, getWallets } = WalletStore();
  const { emailResults, getEmailItems } = EmailStore();
  const { planResults, getPlans, plan, setPlan } = PlanStore();
  const [users, setUsers] = useState<User[]>([]);
  const { setMessage } = MessageStore();
  const [isEmail, setIsEmail] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const url = "/transactions";
  const [id, setId] = useState<number | null>(null);
  const [userId, setUserId] = useState<number | null>(null);
  const [username, setUsername] = useState<string | null>(null);
  let itemId: number | null = null;
  const transactionTypes = ["Deposit", "Withdrawal", "Top"];
  const sources = ["Yes", "No"];

  useEffect(() => {
    const query = window.location.search;
    itemId = Number(new URLSearchParams(query).get("id"));
    const userId = Number(new URLSearchParams(query).get("userId"));
    const usernm = new URLSearchParams(query).get("username");

    setUsername(usernm);
    setUserId(userId);
    if (usernm !== null) {
      findUser(usernm);
      setForm("username", "username");
      setForm("userId", userId);
      getWallets(`/wallets/?username=${username}&limit=30`, setMessage);
      setIsUsername(true);
    }
    if (itemId !== 0 && itemId !== null) {
      setIsEditing(true);
      setId(itemId);
    }
  }, [itemId]);

  useEffect(() => {
    resetForm();
    getPlans("/plans/?limit=30", setMessage);
  }, []);

  useEffect(() => {
    resetForm();
    getEmailItems("/emails/?limit=30", setMessage);
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm(name as keyof typeof formData, value);
  };

  const findUser = async (value: string) => {
    const response = await Get(`/users/find/?username=${value}`);
    const { data } = response;
    if (data) {
      setUsernameList(true);
      selectUser(data.results[0] as User);
    }
  };

  const searchUsers = _debounce(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      if (!value) {
        setUsernameList(false);
        return;
      }
      setUsernameList(true);
      const response = await Get(`/users/find/?username=${value}`);
      const { data } = response;
      if (data) {
        setUsernameList(true);
        setUsers(data.results as User[]);
      }
    },
    1000
  );

  const selectUser = (item: User) => {
    setUsername(item.username);
    setForm("username", item.username);
    setForm("userId", item.id);
    getWallets(`/wallets/?username=${item.username}&limit=30`, setMessage);
    setUsernameList(false);
    setIsUsername(true);
  };

  const openWallets = () => {
    if (formData.username === "") {
      setMessage("Please select user before selecting wallet", false);
      return;
    }
    setWallet((e) => !e);
  };

  const toggleUsernameField = () => {
    if (username !== null) {
      setIsUsername(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    if (formData.amount === 0) {
      setMessage("Please enter amount to continue.", false);
      return;
    }

    if (transactionType === "Select Transaction") {
      setMessage("Please select transaction type to continue", false);
      return;
    }

    if (formData.transactionType === "Deposit") {
      if (source === "Select Source") {
        setMessage(
          "Please select source of fund, if it is from balance or not?",
          false
        );
        return;
      }

      if (formData.fromBalance && walletBalance < formData.amount) {
        setMessage(
          "The wallet has insurfficient balance for this transaction",
          false
        );
        return;
      }

      if (plan.planMinimum > formData.amount) {
        setMessage(
          `The amount is less than plan minimum value: $${plan.planMinimum}`,
          false
        );
        return;
      }

      if (plan.planMaximum !== 0 && plan.planMaximum < formData.amount) {
        setMessage(
          `The amount is greater than plan maximum value: $${plan.planMaximum}`,
          false
        );
        return;
      }
    }

    if (
      formData.transactionType === "Withdrawal" &&
      walletBalance < formData.amount
    ) {
      setMessage(
        "The wallet has insurfficient balance for this transaction",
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
        value: formData.username,
        rules: { blank: true, minLength: 2 },
        field: "Username",
      },
      {
        name: "transactionType",
        value: formData.transactionType,
        rules: { blank: true, minLength: 2 },
        field: "Transaction type",
      },
      {
        name: "emailName",
        value: emailName,
        rules: { blank: false },
        field: "Email Id",
      },
      {
        name: "status",
        value: formData.transactionType === "Top" ? true : false,
        rules: { blank: false },
        field: "Status",
      },
      {
        name: "fromBalance",
        value: formData.fromBalance,
        rules: { blank: false },
        field: "Source of fund",
      },

      {
        name: "time",
        value: new Date().getTime(),
        rules: { blank: true, minLength: 2 },
        field: "Time",
      },
      {
        name: "planId",
        value: plan.id,
        rules: { blank: false },
        field: "Plan ID",
      },
      {
        name: "userId",
        value: userId,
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

    if (isEditing) {
      updateItem(`${url}${id}/`, data, setMessage);
    } else {
      await postItem(url, data, setMessage);
    }
  };

  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">
          {`${isEditing ? `Edit Transaction` : "Create Transaction"}`}
        </div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <div className="w-full stat_card mb-5">
              <div className="flex justify-center">
                <div className="grid-2 grid-lay w-full">
                  <div className="flex flex-col relative">
                    <label className="label" htmlFor="">
                      Transaction Type
                    </label>
                    <div
                      onClick={() => setTransaction((e) => !e)}
                      className="form_input cursor-pointer"
                    >
                      {transactionType}{" "}
                      <i
                        className={`bi bi-caret-down-fill ml-auto ${
                          isTransaction ? "active" : ""
                        }`}
                      ></i>
                    </div>
                    {isTransaction && (
                      <div className="drop_list">
                        {transactionTypes.map((item, index) => (
                          <div
                            onClick={() => {
                              setTransactionType(item);
                              setTransaction((e) => !e);
                              setForm("transactionType", item);
                            }}
                            key={index}
                            className="table_options_items"
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col relative">
                    <label className="label" htmlFor="">
                      Username
                    </label>
                    {isUsername ? (
                      <div
                        onClick={() => toggleUsernameField}
                        className="form_input"
                      >
                        {formData.username}{" "}
                      </div>
                    ) : (
                      <input
                        name="username"
                        placeholder="Search user"
                        type="search"
                        onChange={searchUsers}
                        className="form_input"
                      />
                    )}

                    {usernameList && (
                      <div className="drop_list">
                        {users.map((item, index) => (
                          <div
                            onClick={() => {
                              selectUser(item);
                            }}
                            key={index}
                            className="table_options_items"
                          >
                            {item.username}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col relative">
                    <label className="label" htmlFor="">
                      Wallet Name
                    </label>
                    <div
                      onClick={() => openWallets()}
                      className="form_input cursor-pointer"
                    >
                      {newWallet}{" "}
                      <i
                        className={`bi bi-caret-down-fill ml-auto ${
                          isWallet ? "active" : ""
                        }`}
                      ></i>
                    </div>
                    {isWallet && (
                      <div className="drop_list">
                        {walletResults.map((item, index) => (
                          <div
                            onClick={() => {
                              setNewWallet(item.walletName);
                              setWalletBalance(item.balance);
                              setWallet((e) => !e);
                              setForm("walletId", item.id);
                              setForm("walletName", item.walletName);
                              setForm("symbol", item.symbol);
                              setForm("picture", String(item.picture));
                            }}
                            key={index}
                            className="table_options_items"
                          >
                            {item.walletName}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Amount
                    </label>
                    <input
                      className="form_input"
                      type="number"
                      name="amount"
                      value={formData.amount}
                      onChange={handleInputChange}
                      placeholder="Enter amount "
                    />
                  </div>

                  {transactionType === "Deposit" && (
                    <>
                      <div className="flex flex-col relative">
                        <label className="label" htmlFor="">
                          Plan Name
                        </label>
                        <div
                          onClick={() => setIsPlan((e) => !e)}
                          className="form_input cursor-pointer"
                        >
                          {`${
                            plan.planName === "" ? "Select Plan" : plan.planName
                          }`}
                          <i
                            className={`bi bi-caret-down-fill ml-auto ${
                              isPlan ? "active" : ""
                            }`}
                          ></i>
                        </div>
                        {isPlan && (
                          <div className="drop_list">
                            {planResults.map((item, index) => (
                              <div
                                onClick={() => {
                                  setIsPlan((e) => !e);
                                  setPlan(item);
                                  setForm("planId", item.id);
                                  setForm("planName", item.planName);
                                  setForm("planDuration", item.planDuration);
                                  setForm("planCycle", item.planCycle);
                                  setForm("percent", item.planPercentage);
                                }}
                                key={index}
                                className="table_options_items"
                              >
                                {item.planName}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col relative">
                        <label className="label" htmlFor="">
                          From Balance
                        </label>
                        <div
                          onClick={() => setIsSource((e) => !e)}
                          className="form_input cursor-pointer"
                        >
                          {source}{" "}
                          <i
                            className={`bi bi-caret-down-fill ml-auto ${
                              isSource ? "active" : ""
                            }`}
                          ></i>
                        </div>
                        {isSource && (
                          <div className="drop_list">
                            {sources.map((item, index) => (
                              <div
                                onClick={() => {
                                  setSource(item);
                                  setIsSource((e) => !e);
                                  setForm(
                                    "fromBalance",
                                    item === "Yes" ? true : false
                                  );
                                }}
                                key={index}
                                className="table_options_items"
                              >
                                {item}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Date
                    </label>
                    <div className="flex justify-between">
                      <div className="form_input sm w-input mr-6 flex-1">
                        {formData.dateCreated
                          ? `${formData.dateCreated}`
                          : `Set Date & Time`}
                      </div>

                      <label className="time_btn" htmlFor="date">
                        <i className="time_icon bi bi-calendar-week"></i>
                        <input
                          id="date"
                          className="sm opacity-0 w-8"
                          name="dateCreated"
                          type="datetime-local"
                          onChange={handleInputChange}
                        />
                      </label>
                    </div>
                  </div>

                  <div className="flex flex-col relative">
                    <label className="label" htmlFor="">
                      Email Name
                    </label>
                    <div
                      onClick={() => setIsEmail((e) => !e)}
                      className="form_input cursor-pointer"
                    >
                      {email}{" "}
                      <i
                        className={`bi bi-caret-down-fill ml-auto ${
                          isEmail ? "active" : ""
                        }`}
                      ></i>
                    </div>
                    {isEmail && (
                      <div className="drop_list">
                        {emailResults.map((item, index) => (
                          <div
                            onClick={() => {
                              setEmail(item.title);
                              setIsEmail(false);
                              setEmailName(item.name);
                            }}
                            key={index}
                            className="table_options_items"
                          >
                            {item.title}
                          </div>
                        ))}
                      </div>
                    )}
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
                        href={`/admin/transactions`}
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

export default CreateTransaction;
