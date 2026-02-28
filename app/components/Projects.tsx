"use client";
import { motion } from "motion/react";
import { useState, useContext } from "react";
import { projectList, IsMobileContext } from "../constants";
import Link from "next/link";
export default function Projects() {
  const isMobile = useContext(IsMobileContext);
  const [activeProject, setActiveProject] = useState(0);

  const projectComponents = projectList.map((p, idx) => (
    <motion.div
      key={idx}
      className={`first:rounded-t-[8px] lg:first:rounded-t-[0px] lg:first:rounded-l-[8px] last:rounded-b-[8px] lg:last-rounded-b-[0px] lg:last:rounded-r-[8px] h-[600px] bg-linear-to-br from-[#161A31] to-[#06091F] border border-[#6971A266] flex w-[150px]  relative lg:shadow-[-6px_0px_12px_#0000004e] shadow-[0px_-6px_12px_#0000004e] first:shadow-none  ${
        activeProject === idx
          ? ""
          : "hover:translate-y-[-6px] duration-300 transition-transform cursor-pointer"
      }`}
      variants={{
        inactive: {
          width: isMobile ? "98%" : 150,
          height: isMobile ? 100 : 600,
        },
        active: {
          width: isMobile ? "98%" : 400,
          height: isMobile ? 600 : 600,
        },
      }}
      animate={activeProject === idx ? "active" : "inactive"}
      onClick={() => {
        setActiveProject(idx);
      }}
    >
      <motion.div
        variants={{
          active: {
            rotate: isMobile ? 0 : 0,
            top: "18%",
            y: 0,
            fontSize: "36px",
          },
          inactive: {
            rotate: isMobile ? 0 : -90,
            top: isMobile ? "50%" : "70%",
            y: isMobile ? "-50%" : 0,
            fontSize: "24px",
          },
        }}
        transition={{ duration: 0.5 }}
        className="flex absolute left-[30px] duration-1000 transition-colors  font-medium text-lilac-50 flex-col gap-[12px] max-w-full"
      >
        <div className="relative w-full flex min-w-[320px] ">
          {p.title}
          <motion.div
            className="flex flex-col absolute bottom-0 translate-y-[100%] w-full"
            variants={{
              active: {
                opacity: 1,
                display: "block",
                transition: { delay: 0.35, duration: 0.35 },
              },
              inactive: {
                opacity: 0,
                display: "none",
                transition: { duration: 0.1 },
              },
            }}
          >
            <div className=" border-y-[1px] border-[#6971A266] py-[24px]">
              <div className=" text-white max-w-[340px] w-full text-base h-[240px] overflow-y-auto font-normal flex items-stretch flex-col gap-[18px] projectDetails">
                <div className="flex flex-col gap-[10px] w-full">
                  <p>Features</p>
                  <ul className=" list-disc list-inside">
                    {p.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-[10px] w-full">
                  <p>Technologies</p>
                  <ul className=" list-disc list-inside">
                    {p.tech.map((tech, idx) => (
                      <li key={idx}>{tech}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="w-full justify-between items-center flex pr-4 pt-6">
              <Link
                href={p.url}
                target="_blank"
                className="text-sm text-lilac-100 hover:scale-[1.02] transition-transform duration-200"
              >
                View project <span>➜</span>
              </Link>
              <Link
                href={p.github}
                target="_blank"
                className="text-sm text-white hover:scale-[1.02] transition-transform duration-200"
              >
                View code <span>➜</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  ));
  return (
    <div className="flex flex-col  pt-[120px] pb-[100px] w-full gap-[24px] items-center">
      <p className="text-white text-[24px] lg:text-[30px] font-medium text-nowrap">
        Featured <span className="text-lilac-100">projects</span>
      </p>
      <div className="flex justify-center items-center lg:flex-row flex-col w-full">
        {projectComponents}
      </div>
    </div>
  );
}
