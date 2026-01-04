"use client";
import Aside from "@/components/Admin/Aside";
import Link from "next/link";
import { useState, useEffect } from "react";
import AboutStore from "@/src/zustand/team/About";
import { MessageStore } from "@/src/zustand/msgStore";
import { validateInputs } from "@/lib/validation";
import { appendForm } from "@/lib/helpers";
import Tiptap from "@/components/Admin/Editor/TextEditor";

const CreateAbout: React.FC = () => {
  const { about, setForm, loading, updateItem, postItem, getAbout, resetForm } =
    AboutStore();
  const { setMessage } = MessageStore();
  const [isEditing, setIsEditing] = useState(false);
  const [page_size] = useState(20);
  const [sort] = useState("-time");
  const url = "/about";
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
        getAbout(`${url}/?id=${itemId}`, setMessage);
      } else {
        setId(null);
        setIsEditing(false);
        resetForm();
      }
    };

    initialize();
  }, [itemId]);

  const handleFileChange =
    (key: keyof typeof about) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files ? e.target.files[0] : null;
      setForm(key, file);
    };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm(name as keyof typeof about, value);
  };

  const fillContent = (text: string) => {
    setContent(text);
    setForm("content", text);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    const inputsToValidate = [
      {
        name: "aboutType",
        value: about.aboutType,
        rules: { blank: true },
        field: "Type field",
      },
      {
        name: "title",
        value: about.title,
        rules: { blank: true },
        field: "Title field",
      },
      {
        name: "content",
        value: content !== "" ? about.content : about.content,
        rules: { blank: true },
        field: "Content field",
      },
      {
        name: "video",
        value: about.video,
        rules: { blank: false },
        field: "Video field",
      },
      {
        name: "certificate",
        value: about.certificate,
        rules: { blank: false, maxSize: 3 },
        field: "Certificate file",
      },
      {
        name: "document",
        value: about.document,
        rules: { blank: false, maxSize: 100 },
        field: "Document file",
      },
      {
        name: "banner",
        value: about.banner,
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
          {`${isEditing ? `Edit About` : "Create About"}`}
        </div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <div className="w-full stat_card mb-5">
              <div className="flex justify-center">
                <div className="grid-2 grid-lay w-full">
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      About Type
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="aboutType"
                      value={about.aboutType}
                      onChange={handleInputChange}
                      placeholder="Enter about type"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Title
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="title"
                      value={about.title}
                      onChange={handleInputChange}
                      placeholder="Enter title "
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Video URL
                    </label>
                    <input
                      className="form_input"
                      name="video"
                      value={about.video}
                      onChange={handleInputChange}
                      type="text"
                      placeholder="Enter video"
                    />
                  </div>
                </div>
              </div>

              <Tiptap
                value={about.content}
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
                <label htmlFor="banner" className="custom_btn mr-3">
                  <input
                    className="file_input"
                    type="file"
                    name="banner"
                    id="banner"
                    accept="image/*"
                    onChange={handleFileChange("banner")}
                  />
                  <i className="bi bi-cloud-arrow-up text-2xl mr-2"></i>
                  Picture
                </label>
                <label htmlFor="certificate" className="custom_btn mr-3">
                  <input
                    className="file_input"
                    type="file"
                    name="certificate"
                    id="certificate"
                    onChange={handleFileChange("certificate")}
                  />
                  <i className="bi bi-cloud-arrow-up text-2xl mr-2"></i>
                  Cert.
                </label>
                <label htmlFor="certificate" className="custom_btn mr-3">
                  <input
                    className="file_input"
                    type="file"
                    name="document"
                    id="document"
                    onChange={handleFileChange("document")}
                  />
                  <i className="bi bi-cloud-arrow-up text-2xl mr-2"></i>
                  Doc.
                </label>
                <div className="custom_btn" onClick={handleSubmit}>
                  Submit
                </div>

                <Link
                  href={`/admin/pages/about`}
                  className="custom_btn ml-auto"
                >
                  About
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

export default CreateAbout;
