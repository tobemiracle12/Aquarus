"use client";
import { useEffect, useState } from "react";
import UserStore from "@/src/zustand/team/User";
import { MessageStore } from "@/src/zustand/msgStore";
import { validateInputs } from "@/lib/validation";
import { appendForm } from "@/lib/helpers";
import { User } from "@/src/interface/team/interface";
import { useAuthStore } from "@/src/zustand/authStore";

const SetPassword: React.FC = () => {
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [user, setUser] = useState<User | null>();
  const { loading, updateItem } = UserStore();
  const { setMessage } = MessageStore();
  const url = "/users/";

  useEffect(() => {
    const user = useAuthStore.getState().user;
    if (user) {
      setUser(user);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    const inputsToValidate = [
      {
        name: "password",
        value: password,
        rules: { blank: true },
        field: "Password",
      },
      {
        name: "newPassword",
        value: newPassword,
        rules: { blank: true },
        field: "New Password",
      },
      {
        name: "confirmPassword",
        value: confirmPassword,
        rules: { blank: true },
        field: "Confirm Password",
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

    updateItem(`${url}?id=${user?.username}`, data, setMessage);
  };
  return (
    <>
      <div className="w-full stat_card mb-5">
        <div className="flex justify-center">
          <div className="grid-3 grid-lay w-full">
            <div className="flex flex-col">
              <label className="label" htmlFor="">
                Current Password
              </label>
              <input
                className="form_input"
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
              />
            </div>
            <div className="flex flex-col">
              <label className="label" htmlFor="">
                New Password
              </label>
              <input
                className="form_input"
                type="password"
                name="newPassword"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
              />
            </div>
            <div className="flex flex-col">
              <label className="label" htmlFor="">
                Confirm Password
              </label>
              <input
                className="form_input"
                name="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                type="password"
                placeholder="Confirm password"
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

export default SetPassword;
