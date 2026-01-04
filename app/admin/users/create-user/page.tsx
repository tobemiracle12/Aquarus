"use client";
import Aside from "@/components/Admin/Aside";
import CreateUser from "@/components/Admin/CreateUser";
import UserTransactions from "@/components/Admin/UserTransactions";
import SetWallet from "@/components/Dashboard/SetWallet";
import { useEffect, useState } from "react";

const Users: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  useEffect(() => {
    const query = window.location.search;
    const itemId = new URLSearchParams(query).get("id");
    if (itemId !== null) {
      setIsEditing(true);
    }
  }, []);
  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">{`${
          isEditing ? "Edit User" : "Create User"
        }`}</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <CreateUser />
            <SetWallet />
            <UserTransactions />
          </div>
          <Aside />
        </div>
      </div>
    </>
  );
};

export default Users;
