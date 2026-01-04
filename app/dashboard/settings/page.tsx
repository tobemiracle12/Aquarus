"use client";
import Aside from "@/components/Dashboard/Aside";
import SetPassword from "@/components/Dashboard/SetPassword";
import SetWallet from "@/components/Dashboard/SetWallet";

const Settings: React.FC = () => {
  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Settings</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <SetWallet />
            <div className="mb-3 page_title">Set Password</div>
            <SetPassword />
          </div>
          <Aside />
        </div>
      </div>
    </>
  );
};

export default Settings;
