"use client";
import { NavItem, handleScroll, SectionRefContext } from "../constants";
import { motion } from "motion/react";
import { useContext } from "react";

export default function Nav({
  activeSection,
  navItems,
}: {
  activeSection: NavItem;
  navItems: NavItem[];
}) {
  const sectionRefs = useContext(SectionRefContext);
  const onKeyPress =
    (section: NavItem) => (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleScroll(section, sectionRefs);
      }
    };
  const navBtns = navItems.map((item) => (
    <button
      type="button"
      key={item}
      onClick={() => {
        handleScroll(item, sectionRefs);
      }}
      onKeyDown={onKeyPress(item)}
      className={`${
        activeSection === item ? "text-white" : "text-[#C1C2D3]"
      } cursor-pointer hover:scale-[1.02] transition-transform duration-200 relative`}
    >
      {item[0].toUpperCase() + item.slice(1)}
      {activeSection === item && (
        <motion.div
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          layoutId="underline"
          className=" w-[4px] h-[4px] bg-white rounded-full absolute bottom-[-8px] left-[50%] -translate-x-[50%]"
        />
      )}
    </button>
  ));
  return (
    <nav className="w-full flex justify-center fixed top-[50px] left-0 z-50">
      <div className=" font-medium   tracking-[-0.48px] bg-linear-to-br from-[#161A31] to-[#06091F]  py-[24px] flex gap-[32px] rounded-[14px] border border-[#6971A266] leading-[18px] justify-center max-w-[355px] w-full">
        {navBtns}
      </div>
    </nav>
  );
}
