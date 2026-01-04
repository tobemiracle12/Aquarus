"use client";

import { useState, useEffect, useRef } from "react";

import { useAuthStore } from "@/src/zustand/authStore";
import { QRCodeCanvas } from "qrcode.react";

const Referral: React.FC = () => {
  const [domain, setDomain] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const user = useAuthStore.getState().user;
    if (typeof window !== "undefined" && user) {
      setDomain(`${window.location.origin}/?ref=${user.username}`);
    }
  }, []);

  const handleCopy = () => {
    if (inputRef.current) {
      navigator.clipboard.writeText(inputRef.current.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const observe = () => {};

  return (
    <>
      <div className="flex flex-col items-center">
        <div className="stat_card">
          {domain && <QRCodeCanvas value={domain} size={200} />}
        </div>

        <div className="relative stat_card w-full max-w-[320px] flex items-center">
          {domain !== "" && (
            <input
              ref={inputRef}
              className="form_input w-full mr-3 p-2 border rounded"
              type="text"
              value={domain}
              onChange={observe}
              placeholder="Enter text..."
            />
          )}
          <i
            className="bi bi-clipboard text-2xl text-[var(--custom)] cursor-pointer"
            onClick={handleCopy}
          ></i>
          {copied && (
            <div
              className={`absolute bg-black text-[var(--custom)]  right-0  text-sm px-2 py-1 rounded animate-fadeOut z-30`}
            >
              Copied!
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Referral;
