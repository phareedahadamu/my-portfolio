"use client";
import { motion } from "motion/react";
import Image from "next/image";
import CopyToClipboard from "./CopyToClipboard";
export default function Contact() {
  const email = "farida.adamu.eboreime@gmail.com";
  return (
    <div className="pt-[100px] lg:pt-[240px] pb-[40px] flex flex-col items-center gap-[120px] lg:gap-[180px] w-full">
      <div className="flex flex-col gap-[24px] items-center">
        <p className="text-[48px] tracking-[-3.6px] text-center font-bold text-white leading-[100%]">
          Let&apos;s <span className="text-lilac-100">work</span> together.
        </p>
        <p className="leading-[120%] tracking-[25%] text-lilac-50 text-[20px] w-full text-center">
          My inbox is always open—whether it&apos;s a project, a question, or
          just a hello.
        </p>
        <div className="relative">
          <motion.a
            href={`mailto:${email}?subject=Let's work together!`}
            target="_blank"
            whileHover="hovered"
            className="text-white font-medium text-[18px]  tracking-[-0.48px] bg-linear-to-br from-[#161A31] to-[#06091F] px-[40px] py-[22px] flex gap-[8px] rounded-[14px] border border-[#6971A266] cursor-pointer hover:shadow-[-2px_-2px_8px_#6971A266,2px_2px_8px_#6971A266] duration-200 transition-shadow"
          >
            <span>Email me</span>
            <motion.span
              variants={{
                hovered: { scale: 1.2, rotate: 22.5 },
              }}
              transition={{ type: "spring", stiffness: 300, duration: 200 }}
              className="-rotate-45"
            >
              ➜
            </motion.span>
          </motion.a>
          <div className="absolute -right-[36px] top-[50%] -translate-y-[50%]">
            <CopyToClipboard text={email} />
          </div>
        </div>
      </div>
      <div className="flex justify-between text-white text-[14px] w-[98%] max-w-[1350px] items-center">
        <p>© 2025 Farida | Built with Next JS + Motion.</p>
        <div className="flex gap-[14px] items-center">
          <a
            className="size-[24px] rounded-full  flex justify-center items-center hover:animate-bounce cursor-pointer"
            href="https://github.com/phareedahadamu"
            target="_blank"
          >
            <Image
              src="/github.svg"
              width={800}
              height={800}
              alt="github-logo"
              className="w-[24px] h-auto"
            />
          </a>
          <a
            className="size-[24px] rounded-full bg-[#969696ff] flex justify-center items-center hover:animate-bounce cursor-pointer"
            href="https://x.com/pharreedah?t=4VkbThbUwL6k2nlryZmEfg&s=09"
            target="_blank"
          >
            <Image
              src="/twitter-x.svg"
              width={16}
              height={16}
              alt="X-logo"
              className="w-[16px] h-auto"
            />
          </a>
        </div>
      </div>
    </div>
  );
}
