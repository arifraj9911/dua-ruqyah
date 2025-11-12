"use client";

import Image from "next/image";
import topLogo from "@/assets/icon/nav_logo.svg";
import search from "@/assets/icon/search.svg";
import setting from "@/assets/icon/setting.svg";
import directRight from "@/assets/icon/direct-right.svg";
import { Settings } from "lucide-react";
import { useState } from "react";
import SettingDrawer from "../ui/setting-drawer";

export default function Navbar() {
  const [isSettingOpen, setIsSettingOpen] = useState(false);

  const toggleSettings = () => {
    setIsSettingOpen((prev) => !prev);
  };

  return (
    <header className="flex border-b border-[#ececec] py-4 px-4 sm:px-10 bg-white min-h-[70px] tracking-wide z-50 relative">
      <div className="flex flex-wrap items-center justify-between gap-5 w-full">
        <Image width={300} height={300} src={topLogo} alt="logo" />
        <a href="javascript:void(0)" className="hidden max-sm:block">
          <Image
            width={144}
            height={144}
            src="https://readymadeui.com/readymadeui-short.svg"
            alt="logo"
            className="w-9"
          />
        </a>

        <div className="flex max-lg:ml-auto space-x-4 items-center">
          <Image src={search} alt="search" width={44} height={44} />
          <Image src={setting} alt="setting" width={44} height={44} />
          <span
            onClick={toggleSettings}
            className="w-11 h-11 bg-accent rounded-full flex items-center justify-center cursor-pointer hover:opacity-80 transition"
          >
            <Settings className="text-primary" />
          </span>
          <button className="bg-primary text-white px-3 py-2 rounded-[30px] flex items-center gap-2">
            <span className="-mt-0.5 text-base">Support Us</span>
            <Image
              src={directRight}
              alt="direct_right"
              width={16}
              height={16}
            />
          </button>
        </div>
      </div>

      {/* setting drawer */}
      <SettingDrawer
        isSettingOpen={isSettingOpen}
        setIsSettingOpen={setIsSettingOpen}
      />
    </header>
  );
}
