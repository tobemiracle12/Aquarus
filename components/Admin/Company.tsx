"use client";
import Aside from "@/components/Admin/Aside";
import { useState } from "react";
import CompanyStore from "@/src/zustand/team/Company";
import { MessageStore } from "@/src/zustand/msgStore";
import { validateInputs } from "@/lib/validation";
import { appendForm } from "@/lib/helpers";

const Company: React.FC = () => {
  const { formData, setForm, loading, updateItem } = CompanyStore();
  const { setMessage } = MessageStore();
  const [page_size] = useState(20);
  const [sort] = useState("-time");
  const url = "/company";

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm(name as keyof typeof formData, value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    const inputsToValidate = [
      {
        name: "systemEmail",
        value: formData.systemEmail,
        rules: { blank: false },
        field: "System email",
      },
      {
        name: "companyName",
        value: formData.companyName,
        rules: { blank: false },
        field: "Company Name",
      },
      {
        name: "companyAddress",
        value: formData.companyAddress,
        rules: { blank: false },
        field: "Company address",
      },
      {
        name: "phoneNumber",
        value: formData.phoneNumber,
        rules: { blank: false },
        field: "Phone Number",
      },
      {
        name: "activeMembers",
        value: formData.activeMembers,
        rules: { blank: false },
        field: "Active members",
      },
      {
        name: "tradeCommission",
        value: formData.tradeCommission,
        rules: { blank: false },
        field: "Trade commission",
      },
      {
        name: "onlineMembers",
        value: formData.onlineMembers,
        rules: { blank: false },
        field: "Online members",
      },
      {
        name: "totalMembers",
        value: formData.totalMembers,
        rules: { blank: false },
        field: "total members",
      },
      {
        name: "ai",
        value: formData.ai,
        rules: { blank: false },
        field: "AI Investment",
      },
      {
        name: "normal",
        value: formData.normal,
        rules: { blank: false },
        field: "Normal Investment",
      },
      {
        name: "dailyIncrease",
        value: formData.dailyIncrease,
        rules: { blank: false },
        field: "Daily increase",
      },
      {
        name: "referralPercent",
        value: formData.referralPercent,
        rules: { blank: false },
        field: "Referral percent",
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
        <div className="mb-3 page_title">Company Settings</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <div className="w-full stat_card mb-5">
              <div className="flex justify-center">
                <div className="grid-2 grid-lay w-full">
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      System Email
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="systemEmail"
                      value={formData.systemEmail}
                      onChange={handleInputChange}
                      placeholder="Enter system email"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Company Name
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      placeholder="Enter company name"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Company Address
                    </label>
                    <input
                      className="form_input"
                      name="companyAddress"
                      value={formData.companyAddress}
                      onChange={handleInputChange}
                      type="text"
                      placeholder="Enter companyAddress"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Phone Number
                    </label>
                    <input
                      className="form_input"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      type="text"
                      placeholder="Enter phoneNumber"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Active Members
                    </label>
                    <input
                      className="form_input"
                      name="activeMembers"
                      value={formData.activeMembers}
                      onChange={handleInputChange}
                      type="number"
                      placeholder="Enter active members"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Total Members
                    </label>
                    <input
                      className="form_input"
                      name="totalMembers"
                      value={formData.totalMembers}
                      onChange={handleInputChange}
                      type="number"
                      placeholder="Enter total members"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Online Members
                    </label>
                    <input
                      className="form_input"
                      name="onlineMembers"
                      value={formData.onlineMembers}
                      onChange={handleInputChange}
                      type="number"
                      placeholder="Enter online members"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Daily Increase
                    </label>
                    <input
                      className="form_input"
                      name="dailyIncrease"
                      value={formData.dailyIncrease}
                      onChange={handleInputChange}
                      type="number"
                      placeholder="Enter daily increase"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Purchase
                    </label>
                    <input
                      className="form_input"
                      name="purchase"
                      value={formData.purchase}
                      onChange={handleInputChange}
                      type="number"
                      placeholder="Enter purchase"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Referral Percent
                    </label>
                    <input
                      className="form_input"
                      name="referralPercent"
                      value={formData.referralPercent}
                      onChange={handleInputChange}
                      type="number"
                      placeholder="Enter referral percent"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Trade Commission
                    </label>
                    <input
                      className="form_input"
                      name="tradeCommission"
                      value={formData.tradeCommission}
                      onChange={handleInputChange}
                      type="number"
                      placeholder="Enter trade commission"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Normal Investment
                    </label>
                    <input
                      className="form_input"
                      name="normal"
                      value={formData.normal}
                      onChange={handleInputChange}
                      type="text"
                      placeholder="Enter normal investment"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      AI Investment
                    </label>
                    <input
                      className="form_input"
                      name="ai"
                      value={formData.ai}
                      onChange={handleInputChange}
                      type="text"
                      placeholder="Enter ai investment"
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

export default Company;
