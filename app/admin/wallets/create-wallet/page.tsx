"use client";
import Aside from "@/components/Admin/Aside";
import Link from "next/link";
import { useState, useEffect } from "react";
import CurrencyStore from "@/src/zustand/team/Currency";
import { MessageStore } from "@/src/zustand/msgStore";
import { validateInputs } from "@/lib/validation";
import { appendForm } from "@/lib/helpers";
import { Currency } from "@/src/interface/team/interface";

const CreateWallet: React.FC = () => {
  const {
    formData,
    setForm,
    currencies,
    loading,
    updateItem,
    postItem,
    resetForm,
    getCurrency,
  } = CurrencyStore();
  const { setMessage } = MessageStore();
  const [walletName, setName] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const url = "/currency";
  const [id, setId] = useState<number | null>(null);
  let itemId: number | null = null;

  useEffect(() => {
    const query = window.location.search;
    itemId = Number(new URLSearchParams(query).get("id"));
    const name = new URLSearchParams(query).get("name");

    const initialize = async () => {
      if (itemId && itemId !== null && itemId !== 0) {
        setName(String(name));
        setId(itemId);
        setIsEditing(true);
        const existingItem = currencies.find((item) => item.id === itemId);
        if (existingItem) {
          populateFields(existingItem);
        } else {
          await getCurrency(`${url}/?id=${itemId}`, setMessage);
        }
      } else {
        setId(null);
        setIsEditing(false);
        setName("");
        resetForm();
      }
    };

    initialize();
  }, [itemId]);

  const populateFields = (item: Currency) => {
    setForm("address", item.address);
    setForm("name", item.name);
    setForm("symbol", item.symbol);
    setForm("picture", item.picture);
  };

  const handleFileChange =
    (key: keyof typeof formData) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files ? e.target.files[0] : null;
      setForm(key, file);
    };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm(name as keyof typeof formData, value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    const inputsToValidate = [
      {
        name: "name",
        value: formData.name,
        rules: { blank: true },
        field: "Name field",
      },
      {
        name: "address",
        value: formData.address,
        rules: { blank: true },
        field: "Address field",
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
      updateItem(`${url}/?id=${id}`, data, setMessage);
    } else {
      await postItem(url, data, setMessage);
    }
  };
  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">
          {`${isEditing ? `Edit ${walletName}` : "Create Wallet"}`}
        </div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <div className="w-full stat_card mb-5">
              <div className="flex justify-center">
                <div className="grid-2 grid-lay w-full">
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Name
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter name"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Address
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Enter address "
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Symbol
                    </label>
                    <input
                      className="form_input"
                      name="symbol"
                      value={formData.symbol}
                      onChange={handleInputChange}
                      type="text"
                      placeholder="Enter symbol"
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                {loading ? (
                  <div className="custom_btn ">
                    <i className="bi bi-person-plus mr-2"></i>
                    Processing...
                  </div>
                ) : (
                  <></>
                )}
              </div>

              <div className="flex ">
                <label htmlFor="picture" className="custom_btn mr-3">
                  <input
                    className="file_input"
                    type="file"
                    name="picture"
                    id="picture"
                    accept="image/*"
                    onChange={handleFileChange("picture")}
                  />
                  <i className="bi bi-cloud-arrow-up text-2xl mr-2"></i>
                  Picture
                </label>
                <div className="custom_btn" onClick={handleSubmit}>
                  Submit
                </div>

                <Link href={`/admin/wallets`} className="custom_btn ml-auto">
                  Wallets
                </Link>
              </div>
            </div>
          </div>
          <Aside />
        </div>
      </div>
    </>
  );
};

export default CreateWallet;
