"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import UserStore from "@/src/zustand/team/User";
import { MessageStore, NavStore } from "@/src/zustand/msgStore";
import { validateInputs } from "@/lib/validation";
import { appendForm } from "@/lib/helpers";

const CreateUser: React.FC = () => {
  const [avatar, setAvatar] = useState<string | null>(null);
  const { formData, setForm, loading, updateItem, postItem, getAUser } =
    UserStore();
  const { setMessage } = MessageStore();
  const [isEditing, setIsEditing] = useState(false);
  const [picture, setPicture] = useState<File | null>(null);
  const url = "/users/";
  const [userId, setUserId] = useState<number | null>(null);
  const { pat } = NavStore();

  useEffect(() => {
    const query = window.location.search;
    const id = new URLSearchParams(query).get("id");
    if (id !== null) {
      setUserId(Number(id));
      setIsEditing(true);
      getAUser(`${url}?id=${id}`, setMessage);
    }
  }, []);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setPicture(file);
      const imageUrl = URL.createObjectURL(file);
      setAvatar(imageUrl);
    }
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
        name: "username",
        value: formData.username,
        rules: { blank: true },
        field: "Username field",
      },
      {
        name: "email",
        value: formData.email,
        rules: { blank: true },
        field: "Email field",
      },
      {
        name: "password",
        value: formData.password,
        rules: { blank: false },
        field: "Password field",
      },

      {
        name: "picture",
        value: picture,
        rules: { blank: false, maxSize: 3 },
        field: "Picture banner",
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
      updateItem(`${url}?id=${userId}`, data, setMessage);
    } else {
      await postItem(`${url}add-user`, data, setMessage);
    }
  };
  return (
    <>
      <div className="w-full stat_card mb-5">
        <div className="flex flex-col items-center mb-5">
          <label
            htmlFor="avatar-upload"
            className="relative group cursor-pointer"
          >
            <div className="w-24 h-24 rounded-full border-2 border-gray-300 overflow-hidden">
              {formData.picture ? (
                <Image
                  loader={() => `${pat}/uploads/${formData.picture}`}
                  style={{ height: "100%", width: "100%" }}
                  src={`/${formData.picture}`}
                  loading="lazy"
                  sizes="100vw"
                  className="object-cover"
                  width={0}
                  height={0}
                  alt="Kevin Rose"
                />
              ) : avatar ? (
                <Image
                  loader={() => `${avatar}`}
                  style={{ height: "100%", width: "100%" }}
                  src={`${avatar}`}
                  loading="lazy"
                  sizes="100vw"
                  className="object-cover"
                  width={0}
                  height={0}
                  alt="Kevin Rose"
                />
              ) : (
                <div className="flex items-center justify-center w-full h-full bg-[var(--custom-color)]">
                  <span className="text-white">Upload</span>
                </div>
              )}
            </div>

            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-white text-sm">Change</span>
            </div>
          </label>
          <div className="text-center w-full mt-2">
            Upload A Profile Picture
          </div>
          <input
            type="file"
            id="avatar-upload"
            className="hidden"
            name="picture"
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>

        <div className="flex justify-center">
          <div className="grid-3 grid-lay w-full">
            <div className="flex flex-col">
              <label className="label" htmlFor="">
                Username
              </label>
              <input
                className="form_input"
                type="text"
                name="username"
                disabled={isEditing}
                value={formData.username}
                onChange={handleInputChange}
                placeholder="Enter username"
              />
            </div>
            <div className="flex flex-col">
              <label className="label" htmlFor="">
                Email
              </label>
              <input
                className="form_input"
                type="text"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter email "
              />
            </div>
            <div className="flex flex-col">
              <label className="label" htmlFor="">
                Password
              </label>
              <input
                className="form_input"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                type="text"
                placeholder="Enter password"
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
            <div className="custom_btn" onClick={handleSubmit}>
              Submit
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CreateUser;
