"use client";

import { FlipWords } from "./ui/flip-words";

import { Spotlight } from "./ui/Spotlight";
import { motion, useInView } from "motion/react";
import { useContext, useRef } from "react";
import { SectionRefContext, handleScroll } from "../constants";

export default function Hero() {
  const sectionRefs = useContext(SectionRefContext);
  const flipWordsRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(flipWordsRef);
  return (
    <div className="h-screen flex flex-col items-center justify-center gap-[30px] relative w-full">
      <Spotlight className="absolute top-[-200px] left-[-150px] hidden md:block" />
      <Spotlight className="absolute top-0 left-[-200px] hidden md:block" />
      <Spotlight className="absolute top-[-30px] left-[-550px] hidden md:block" />
      <Spotlight className="absolute top-[-200px] right-[-150px] scale-x-[-1] hidden md:block" />
      <Spotlight className="absolute top-0 right-[-200px] scale-x-[-1] hidden md:block" />
      <Spotlight className="absolute top-[-30px] right-[-550px] scale-x-[-1] hidden md:block" />
      <div className=" w-full flex flex-col gap-[22px] items-center ">
        <p className="uppercase leading-[120%] tracking-[25%] text-lilac-50 w-full text-center text-sm md:text-base">
          Pixel perfect web solutions with react
        </p>
        <div className="w-full flex flex-col">
          <div className=" flex md:block flex-col items-center w-full text-[48px] md:text-[72px] tracking-[-3.6px] text-center font-bold text-white leading-[100%] relative">
            <span className="">Building </span>
            <motion.span ref={flipWordsRef}>
              {isInView ? (
                <FlipWords
                  className="w-fit lg:max-w-[440px] lg:w-full"
                  words={["smart", "dynamic", "elegant", "future-ready"]}
                />
              ) : (
                <></>
              )}
            </motion.span>
          </div>
          <p className="text-[48px] md:text-[72px] tracking-[-3.6px] text-center font-bold text-white leading-[100%]">
            applications for the web.
          </p>
        </div>
      </div>
      <p className="leading-[120%] tracking-[25%] text-lilac-50 text-[18px] md:text-[24px] w-full text-center">
        Hi! I&apos;m Farida, a Frontend Developer based in Nigeria.
      </p>
      <motion.button
        whileHover="hovered"
        className="text-white font-medium text-[18px]  tracking-[-0.48px] bg-linear-to-br from-[#161A31] to-[#06091F] px-[40px] py-[22px] flex gap-[8px] rounded-[14px] border border-[#6971A266] cursor-pointer hover:shadow-[-2px_-2px_8px_#6971A266,2px_2px_8px_#6971A266] duration-200 transition-shadow"
        onClick={() => {
          handleScroll("projects", sectionRefs);
        }}
      >
        <span>See my work</span>
        <motion.span
          variants={{
            hovered: { scale: 1.2, rotate: 22.5 },
          }}
          transition={{ type: "spring", stiffness: 300, duration: 200 }}
          className="-rotate-45"
        >
          ➜
        </motion.span>
      </motion.button>
    </div>
  );
}
