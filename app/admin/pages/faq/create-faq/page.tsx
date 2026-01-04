"use client";
import Aside from "@/components/Admin/Aside";
import Link from "next/link";
import { useState, useEffect } from "react";
import FaqStore from "@/src/zustand/team/Faq";
import { MessageStore } from "@/src/zustand/msgStore";
import { validateInputs } from "@/lib/validation";
import { appendForm } from "@/lib/helpers";
import Tiptap from "@/components/Admin/Editor/TextEditor";

const CreateFaq: React.FC = () => {
  const { faq, setForm, resetForm, loading, updateItem, postItem, getFaq } =
    FaqStore();
  const { setMessage } = MessageStore();
  const [isEditing, setIsEditing] = useState(false);
  const url = "/faq";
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
        getFaq(`${url}/?id=${itemId}`, setMessage);
        console.log(content);
      } else {
        setId(null);
        setIsEditing(false);
        resetForm();
      }
    };

    initialize();
  }, [itemId]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm(name as keyof typeof faq, value);
  };

  const fillContent = (text: string) => {
    setContent(text);
    setForm("answer", text);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    const inputsToValidate = [
      {
        name: "category",
        value: faq.category,
        rules: { blank: true },
        field: "Category",
      },
      {
        name: "question",
        value: faq.question,
        rules: { blank: true },
        field: "Question",
      },
      {
        name: "answer",
        value: faq.answer,
        rules: { blank: true },
        field: "Answer",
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
      updateItem(`${url}/?id=${id}&sort=-time&limit=20`, data, setMessage);
    } else {
      await postItem(url, data, setMessage);
    }
  };

  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">
          {`${isEditing ? `Edit Plan` : "Create Plan"}`}
        </div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <div className="w-full stat_card mb-5">
              <div className="flex justify-center">
                <div className="grid-2 grid-lay w-full">
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Category
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="category"
                      value={faq.category}
                      onChange={handleInputChange}
                      placeholder="Enter category"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Faq Question
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="question"
                      value={faq.question}
                      onChange={handleInputChange}
                      placeholder="Enter question"
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-col mb-3">
                <label className="label" htmlFor="">
                  Faq Answer
                </label>
                <Tiptap
                  value={faq.answer}
                  onChange={(content) => fillContent(content)}
                />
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
                <div className="custom_btn" onClick={handleSubmit}>
                  Submit
                </div>

                <Link href={`/admin/pages/faq`} className="custom_btn ml-auto">
                  Faq Table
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

export default CreateFaq;
