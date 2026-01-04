"use client";
import Aside from "@/components/Admin/Aside";
import Link from "next/link";
import { useState, useEffect } from "react";
import ReviewStore from "@/src/zustand/team/Review";
import { MessageStore } from "@/src/zustand/msgStore";
import { validateInputs } from "@/lib/validation";
import countries, { appendForm } from "@/lib/helpers";
import Tiptap from "@/components/Admin/Editor/TextEditor";

const CreateReview: React.FC = () => {
  const {
    reviewForm,
    setForm,
    loading,
    updateItem,
    postItem,
    getReview,
    resetForm,
  } = ReviewStore();
  const { setMessage } = MessageStore();
  const [isEditing, setIsEditing] = useState(false);
  const [isCountry, setIsCountry] = useState(false);
  const [country, setCountry] = useState("Select Country");
  const [page_size] = useState(20);
  const [sort] = useState("-time");
  const url = "/reviews";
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
        getReview(`${url}/?id=${itemId}`, setMessage);
      } else {
        setId(null);
        setIsEditing(false);
        resetForm();
      }
    };

    initialize();
  }, [itemId]);

  const handleFileChange =
    (key: keyof typeof reviewForm) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files ? e.target.files[0] : null;
      setForm(key, file);
    };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm(name as keyof typeof reviewForm, value);
  };

  const fillContent = (text: string) => {
    setContent(text);
    setForm("content", text);
  };

  const selectCountry = (name: string, flag: string) => {
    setForm("country", name);
    setForm("flag", flag);
    setIsCountry(false);
    setCountry(name);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    const inputsToValidate = [
      {
        name: "name",
        value: reviewForm.name,
        rules: { blank: true },
        field: "Name field",
      },
      {
        name: "flag",
        value: reviewForm.flag,
        rules: { blank: true },
        field: "Flag field",
      },
      {
        name: "content",
        value: content !== "" ? reviewForm.content : reviewForm.content,
        rules: { blank: true },
        field: "Content field",
      },
      {
        name: "country",
        value: reviewForm.country,
        rules: { blank: false },
        field: "Country",
      },
      {
        name: "rating",
        value: reviewForm.rating,
        rules: { blank: false },
        field: "Rating",
      },
      {
        name: "picture",
        value: reviewForm.picture,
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
          {`${isEditing ? `Edit Email` : "Create Email"}`}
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
                      value={reviewForm.name}
                      onChange={handleInputChange}
                      placeholder="Enter name"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Rating
                    </label>
                    <input
                      className="form_input"
                      name="rating"
                      value={reviewForm.rating}
                      onChange={handleInputChange}
                      type="number"
                      placeholder="Enter rating"
                    />
                  </div>
                  <div className="flex flex-col">
                    <div className="relative mr-4">
                      <div
                        onClick={() => setIsCountry((e) => !e)}
                        className="flex py-2 rounded-[5px] cursor-pointer justify-between px-3 bg-[var(--secondary)]"
                      >
                        {country}
                        <i
                          className={`bi bi-caret-down-fill transition ml-3 ${
                            isCountry ? "rotate-180" : ""
                          }`}
                        ></i>
                      </div>

                      {isCountry && (
                        <div className="drop_list max max-h-[200px] overflow-auto">
                          {countries.map((item, index) => (
                            <div
                              onClick={() =>
                                selectCountry(item.name, item.flag)
                              }
                              key={index}
                              className="drop_list_item"
                            >
                              {item.name}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <Tiptap
                value={reviewForm.content}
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

                <Link
                  href={`/admin/settings/emails`}
                  className="custom_btn ml-auto"
                >
                  Emails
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

export default CreateReview;
