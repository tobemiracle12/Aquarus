"use client";
import Aside from "@/components/Admin/Aside";
import { useState } from "react";
import SaleStore from "@/src/zustand/team/Sale";
import { MessageStore } from "@/src/zustand/msgStore";
import { validateInputs } from "@/lib/validation";
import { appendForm, formatDate } from "@/lib/helpers";

const TokenSales: React.FC = () => {
  const { formData, setForm, loading, updateItem } = SaleStore();
  const { setMessage } = MessageStore();
  const [page_size] = useState(20);
  const [sort] = useState("-time");
  const url = "/tokens";

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm(name as keyof typeof formData, value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    const inputsToValidate = [
      {
        name: "totalTokens",
        value: formData.totalTokens,
        rules: { blank: false },
        field: "Total token",
      },
      {
        name: "tokenPrice",
        value: formData.tokenPrice,
        rules: { blank: false },
        field: "Token price",
      },
      {
        name: "tokenTime",
        value: Number(new Date(formData.tokenTime).getTime()),
        rules: { blank: false },
        field: "Time",
      },
      {
        name: "purchasedTokens",
        value: formData.purchasedTokens,
        rules: { blank: false },
        field: "Purchased tokens",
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

    updateItem(
      `${url}/?id=${formData.id}&limit=${page_size}&sort=${sort}`,
      data,
      setMessage
    );
  };
  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Token Settings</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <div className="w-full stat_card mb-5">
              <div className="flex justify-center">
                <div className="grid-2 grid-lay w-full">
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Total Tokens
                    </label>
                    <input
                      className="form_input"
                      name="totalTokens"
                      value={formData.totalTokens}
                      onChange={handleInputChange}
                      type="number"
                      placeholder="Enter total members"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Purchased Tokens
                    </label>
                    <input
                      className="form_input"
                      name="purchasedTokens"
                      value={formData.purchasedTokens}
                      onChange={handleInputChange}
                      type="number"
                      placeholder="Enter purchased token"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Token Price
                    </label>
                    <input
                      className="form_input"
                      name="tokenPrice"
                      value={formData.tokenPrice}
                      onChange={handleInputChange}
                      type="number"
                      placeholder="Enter token price"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Token Time
                    </label>
                    <div className="flex justify-between">
                      <div className="form_input sm w-input mr-6 flex-1">
                        {formData.tokenTime
                          ? `${formatDate(Number(formData.tokenTime))}`
                          : `Set Date & Time`}
                      </div>

                      <label className="time_btn" htmlFor="date">
                        <i className="time_icon bi bi-calendar-week"></i>
                        <input
                          id="date"
                          className="sm opacity-0 w-8"
                          name="tokenTime"
                          type="datetime-local"
                          onChange={handleInputChange}
                        />
                      </label>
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
                    <div className="custom_btn" onClick={handleSubmit}>
                      Submit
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

export default TokenSales;
