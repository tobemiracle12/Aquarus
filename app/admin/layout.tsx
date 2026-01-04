"use client";
import "../../styles/admin.css";

import Navigation from "@/components/Admin/Navigation";
import MainHeader from "@/components/Admin/MainHeader";
import Response from "../../components/Messages/Response";

import { MessageStore } from "../../src/zustand/msgStore";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { message } = MessageStore();

  return (
    <>
      {message !== null && <Response />}

      <div className="bg-[var(--secondary)] min-h-[100vh] flex text-[var(--secondary-text)]">
        <Navigation />
        <div className="flex-1 w-full overflow-hidden">
          <MainHeader />
          <div className=" overflow-hidden">{children}</div>
        </div>
      </div>
    </>
  );
}
