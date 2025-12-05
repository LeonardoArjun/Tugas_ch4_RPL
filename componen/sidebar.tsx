"use client";
import Link from "next/link";
import Image from "next/image";
import Logo from "../public/img/logo.png";
import panahbawah from "../public/img/down.png";
import User from "../public/img/User2.png";
import Menu from "../public/img/menu.png";
import { Children, ReactNode, useState } from "react";
import Home from "@/app/page";

type SidebarProps = {
  children: ReactNode;
  title: string;
};

export default function Sidebar({ children, title }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <div className="bg-[#272729] static px-10  top-0 text-white ">
        <nav className="container mx-auto flex justify-between items-center ">
          <div className=" flex flex-1">
            <Image src="/img/logo.png" alt="logo" width={80} height={80} />
          </div>

          <ul className="hidden md:flex flex-1 gap-10 ">
            <li className="flex gap-1">
              <Link href="/News" className=" hover:text-gray-400">
                NEWS
              </Link>
              <Image
                src="/img/down.png"
                alt="panahbawah"
                width={20}
                height={10}
                className=" invert brightness-200"
              />
            </li>
            <li className="flex gap-1">
              <Link href="/" className=" hover:text-gray-400">
                WATCH
              </Link>
              <Image
                src="/img/down.png"
                alt="panahbawah"
                width={20}
                height={15}
                className=" invert brightness-200"
              />
            </li>
            <li className="flex gap-1">
              <Link href="/" className=" hover:text-gray-400">
                LISTEN
              </Link>
              <Image
                src="/img/down.png"
                alt="panahbawah"
                width={20}
                height={15}
                className=" invert brightness-200"
              />
            </li>
            <li className="flex gap-1">
              <Link href="/" className=" hover:text-gray-400">
                LIVE TV
              </Link>
            </li>
          </ul>
          <Image
            src={User}
            alt="profile"
            width={40}
            height={40}
            className="hidden md:inline  invert brightness-0 rounded-full border border-white "
          />
          {isOpen ? (
            <button
              onClick={() => setIsOpen(false)}
              className="md:hidden absolute right-6 top-6
                    text-2xl font-bold"
            >
              X
            </button>
          ) : (
            <button
              onClick={() => setIsOpen(true)}
              className="md:hidden absolute right-6 top-6 text-sm font-bold"
            >
              {" "}
              <Image
                src={Menu}
                alt="Menu"
                width={30}
                height={30}
                className="  invert brightness-0  "
              />
            </button>
          )}
          {isOpen && (
            <div className="md:hidden">
              <ul className=" flex flex-1 gap-10 ">
                <li className="flex gap-1">
                  <Link href="/News" className=" hover:text-gray-400">
                    NEWS
                  </Link>
                  <Image
                    src="/img/down.png"
                    alt="panahbawah"
                    width={20}
                    height={10}
                    className=" invert brightness-200"
                  />
                </li>
                <li className="flex gap-1">
                  <Link href="/" className=" hover:text-gray-400">
                    WATCH
                  </Link>
                  <Image
                    src="/img/down.png"
                    alt="panahbawah"
                    width={20}
                    height={15}
                    className=" invert brightness-200"
                  />
                </li>
                <li className="flex gap-1">
                  <Link href="/" className=" hover:text-gray-400">
                    LISTEN
                  </Link>
                  <Image
                    src="/img/down.png"
                    alt="panahbawah"
                    width={20}
                    height={15}
                    className=" invert brightness-200"
                  />
                </li>
                <li className="flex gap-1">
                  <Link href="/" className=" hover:text-gray-400">
                    LIVE TV
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </nav>
      </div>

      <div className="min-h-screen "> {children}</div>

      <div className=" bg-[#facf16]  w-full py-5">
        <footer className="flex container mx-auto ">
          <div className=" flex flex-1  pl-10">
            <Image
              src="/img/logo.png"
              alt="logo"
              width={180}
              height={180}
              className="rounded-full bg-[#272729]"
            />
          </div>
          <div className=" flex flex-1 gap-x-20 ">
            <div className="flex flex-col gap-y-2">
              <h1 className="font-bold text-3xl">KGT1</h1>
              <ul className="font-medium flex flex-col gap-y-1">
                <li>ABOUT US</li>
                <li>BLOG</li>
                <li>PARTNERSHIPS</li>
              </ul>
            </div>
            <div className="flex flex-col gap-y-2">
              <h1 className="font-bold text-3xl">Resources</h1>
              <ul className="font-medium flex flex-col gap-y-1">
                <li>CUSTOMER SUPPORT </li>
                <li>SERVICE</li>
                <li>FINANCING</li>
              </ul>
            </div>
            <div className="flex flex-col gap-y-2">
              <h1 className="font-bold text-3xl">Resources</h1>
              <ul className="font-medium flex flex-col gap-y-1">
                <li>TWITTER </li>
                <li>INSTAGRAM</li>
                <li>FACEBOOK</li>
              </ul>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
