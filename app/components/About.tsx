"use client";
import Hero from "./Hero";
import { motion, useInView } from "motion/react";
import { useRef, useState, useContext, useEffect } from "react";
import { aboutContent, tools, IsMobileContext } from "../constants";
export default function About() {
  const isMobile = useContext(IsMobileContext);
  const divRef = useRef<HTMLDivElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const aboutContentCards1 = aboutContent.map((item, idx) => {
    if (idx % 2 != 1)
      return (
        <motion.div
          key={idx}
          className="bg-linear-to-br from-[#161A31] to-[#06091F] border border-[#6971A266] p-[6px] max-w-[360px] w-full rounded-[18px] even:z-10"
          variants={{
            open: {
              marginTop: idx === 2 ? -60 : 0,
              rotate: idx === 0 ? -5 : 0,
            },
            closed: { marginTop: 0, rotate: 0 },
          }}
        >
          <div
            className={` from-black-100 via-[#6971A266] from-0% to-black-100 via-30% to-45% text-white   rounded-[12px] flex flex-col gap-[16px] py-[32px] px-[8px] ${
              idx === 0 ? "bg-linear-to-br" : "bg-linear-to-tr"
            }`}
          >
            <p className="font-semibold lg:text-[24px]  text-[20px]">
              {item.title}
            </p>
            <p>{item.description}</p>
          </div>
        </motion.div>
      );
  });
  const aboutContentCards2 = aboutContent.map((item, idx) => {
    if (idx % 2 === 1)
      return (
        <motion.div
          key={idx}
          className="bg-linear-to-br from-[#161A31] to-[#06091F] border border-[#6971A266]  p-[6px] max-w-[360px] w-full rounded-[18px] even:z-10"
          variants={{
            open: {
              marginTop: idx === 3 ? -60 : 0,
              rotate: idx === 1 ? 5 : 0,
            },
            closed: { marginTop: 0, rotate: 0 },
          }}
        >
          <div
            className={`${
              idx === 1 ? "bg-linear-to-bl" : "bg-linear-to-tl"
            } from-black-100 via-[#6971A266] from-0% to-black-100 via-30% to-45% text-white   rounded-[12px] flex flex-col gap-[16px] py-[32px] px-[8px]`}
          >
            <p className="font-semibold text-[20px] lg:text-[24px]">
              {item.title}
            </p>
            <p>{item.description}</p>
          </div>
        </motion.div>
      );
  });
  const toolPills = tools.map((tool, index) => (
    <motion.div
      variants={{
        open: { opacity: 1, y: [-50, 15, 0] },
        closed: { opacity: 0, y: [0, 0, -50], transition: { duration: 0.3 } },
      }}
      key={index}
      className="text-nowrap rounded-full border-[#cbacf967] border-[3px] text-[#e4ecff] text-[14px] py-[6px] flex justify-center w-[110px] shadow-[0_0_8px_2px_#cbacf967,0_0_8px_2px_#cbacf967_inset]"
    >
      {tool}
    </motion.div>
  ));

  const isInView = useInView(divRef, { margin: "-300px 0px -300px 0px" });

  useEffect(() => {
    if (isInView) setIsOpen(true);
    else setIsOpen(false);
  }, [isInView]);
  return (
    <div className="w-full flex flex-col ">
      <Hero />
      <motion.div
        className={`w-full ${
          isMobile ? "pt-[54px]" : " py-[60px]"
        } flex  flex-col gap-[24px] items-center`}
        layout
      >
        <motion.div
          ref={divRef}
          transition={{ duration: 0.5 }}
          className="w-full flex lg:justify-center gap-[36px] lg:gap-[24px] relative flex-col lg:flex-row items-center lg:items-start lg:h-[400px]"
          animate={!isMobile ? (isOpen ? "open" : "closed") : ""}
          layout
        >
          <motion.p
            variants={{
              open: { display: "none", opacity: 0 },
              closed: { display: "block", opacity: 1 },
            }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="text-white text-[24px] lg:text-[30px] font-medium absolute top-[-60px] left-[50%] -translate-x-[50%] text-nowrap"
          >
            My <span className="text-lilac-100">approach</span> to building.
          </motion.p>
          <motion.div
            className="flex flex-col gap-[24px]"
            variants={{
              open: { rotate: -15, marginRight: 130 },
              closed: { rotate: 0, marginRight: 0 },
            }}
            transition={{ duration: 1 }}
          >
            {aboutContentCards1}
          </motion.div>

          <motion.div
            className="flex flex-col gap-[24px]"
            variants={{
              open: { rotate: 15, marginLeft: 130 },
              closed: { rotate: 0, marginLeft: 0 },
            }}
            transition={{ duration: 1 }}
          >
            {aboutContentCards2}
          </motion.div>
          <motion.div
            className="text-white lg:absolute lg:top-0 lg:left-[50%] lg:-translate-x-[50%] grid lg:grid-cols-2 gap-[18px] grid-cols-3"
            variants={{
              open: { transition: { staggerChildren: 0.2 } },
              closed: {},
            }}
          >
            {toolPills}
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
