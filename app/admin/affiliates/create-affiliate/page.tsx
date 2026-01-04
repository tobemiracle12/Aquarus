"use client";
import Aside from "@/components/Admin/Aside";
import Link from "next/link";
import { useState, useEffect } from "react";
import AffiliateStore from "@/src/zustand/team/Affiliate";
import { MessageStore } from "@/src/zustand/msgStore";
import { validateInputs } from "@/lib/validation";
import { appendForm } from "@/lib/helpers";
import Tiptap from "@/components/Admin/Editor/TextEditor";

const CreateAffiliate: React.FC = () => {
  const {
    affiliateForm,
    setForm,
    loading,
    updateItem,
    postItem,
    getAffiliate,
    resetForm,
  } = AffiliateStore();
  const { setMessage } = MessageStore();
  const [isEditing, setIsEditing] = useState(false);
  const [page_size] = useState(20);
  const [sort] = useState("-time");
  const url = "/affiliates";
  const [id, setId] = useState<number | null>(null);
  let itemId: number | null = null;
  const [content, setContent] = useState<string>("");

  useEffect(() => {
    const query = window.location.search;
    itemId = Number(new URLSearchParams(query).get("id"));

    const initialize = async () => {
      if (itemId !== 0 && itemId !== null) {
        setId(Number(itemId));
        setIsEditing(true);
        getAffiliate(`${url}/?id=${itemId}`, setMessage);
      } else {
        setId(null);
        setIsEditing(false);
        resetForm();
      }
    };

    initialize();
  }, [itemId]);

  const handleFileChange =
    (key: keyof typeof affiliateForm) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files ? e.target.files[0] : null;
      setForm(key, file);
    };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm(name as keyof typeof affiliateForm, value);
  };

  const fillContent = (text: string) => {
    setContent(text);
    setForm("description", text);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    const inputsToValidate = [
      {
        name: "reward",
        value: affiliateForm.reward,
        rules: { blank: false },
        field: "Reward field",
      },
      {
        name: "name",
        value: affiliateForm.name,
        rules: { blank: true },
        field: "Name field",
      },
      {
        name: "social",
        value: affiliateForm.social,
        rules: { blank: false },
        field: "Social field",
      },
      {
        name: "link",
        value: affiliateForm.link,
        rules: { blank: false },
        field: "Link field",
      },
      {
        name: "Description",
        value:
          content !== ""
            ? affiliateForm.description
            : affiliateForm.description,
        rules: { blank: false },
        field: "Description",
      },
      {
        name: "picture",
        value: affiliateForm.picture,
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
      updateItem(
        `${url}/?id=${id}&limit=${page_size}&sort=${sort}`,
        data,
        setMessage
      );
    } else {
      await postItem(url, data, setMessage);
    }
  };
  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">
          {`${isEditing ? `Edit Affiliate` : "Create Affiliate"}`}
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
                      value={affiliateForm.name}
                      onChange={handleInputChange}
                      placeholder="Enter name"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Social
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="social"
                      value={affiliateForm.social}
                      onChange={handleInputChange}
                      placeholder="Enter social"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Price
                    </label>
                    <input
                      className="form_input"
                      name="reward"
                      value={affiliateForm.reward}
                      onChange={handleInputChange}
                      type="number"
                      placeholder="Enter reward"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Link
                    </label>
                    <input
                      className="form_input"
                      name="link"
                      value={affiliateForm.link}
                      onChange={handleInputChange}
                      type="text"
                      placeholder="Enter link"
                    />
                  </div>
                </div>
              </div>

              <Tiptap
                value={affiliateForm.description}
                onChange={(content) => fillContent(content)}
              />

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

              <div className="flex flex-wrap">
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

                <Link href={`/admin/affiliates`} className="custom_btn ml-auto">
                  Affiliate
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

export default CreateAffiliate;
