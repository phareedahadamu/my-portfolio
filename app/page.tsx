"use client";

import {
  navItems,
  sectionComponents,
  SectionRefContext,
  IsMobileContext,
} from "./constants";
import Nav from "./components/Nav";
import { useActiveSection } from "./hooks";
import { useState, useEffect } from "react";

export default function Main() {
  const { activeSection, sectionRefs } = useActiveSection();
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1024px)");
    setIsMobile(mediaQuery.matches);
    const handleChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const sectionComps = navItems.map((item, idx) => {
    const Section = sectionComponents[item];
    return (
      <section
        id={item}
        key={item}
        ref={(el) => {
          sectionRefs.current[idx] = el;
        }}
        className="w-full flex"
      >
        <Section />
      </section>
    );
  });
  return (
    <SectionRefContext value={sectionRefs}>
      <IsMobileContext value={isMobile}>
        <main className="flex flex-col bg-black-100 items-stretch justify-center relative w-full min-h-screen">
          {isMobile === null ? (
            <div className="w-full flex justify-center">
              <div className="loader"></div>
            </div>
          ) : (
            <>
              <Nav activeSection={activeSection} navItems={navItems} />
              {sectionComps}
            </>
          )}
        </main>
      </IsMobileContext>
    </SectionRefContext>
  );
}
