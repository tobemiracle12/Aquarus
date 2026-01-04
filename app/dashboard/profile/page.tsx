"use client";
import Aside from "@/components/Dashboard/Aside";
import CreateUser from "@/components/Dashboard/CreateUser";
const Users: React.FC = () => {
  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">User Profile</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <CreateUser />
          </div>
          <Aside />
        </div>
      </div>
    </>
  );
};

export default Users;
