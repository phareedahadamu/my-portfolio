import { useRef, useEffect, useState } from "react";
import { NavItem } from "./constants";
// import { useTransform, MotionValue } from "motion/react";

export function useActiveSection() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeSection, setActiveSection] = useState<NavItem>("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as NavItem);
          }
        });
      },
      { threshold: 0.3 }
    );

    sectionRefs.current.forEach((ref) => ref && observer.observe(ref));

    return () => observer.disconnect();
  });

  return { activeSection, sectionRefs };
}

// export function useParallax(value: MotionValue<number>) {
//   return useTransform(value, [600, 1200], [0, 150]);
// }
