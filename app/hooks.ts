import { useRef, useEffect, useState } from "react";
import { NavItem } from "./constants";
// import { useTransform, MotionValue } from "motion/react";

export function useActiveSection() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeSection, setActiveSection] = useState<NavItem>("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);

        if (visibleSections.length === 0) return;

        visibleSections.sort(
          (a, b) => b.intersectionRatio - a.intersectionRatio,
        );

        const mostVisible = visibleSections[0];

        setActiveSection(mostVisible.target.id as NavItem);
      },
      {
        threshold: [0.3, 0.5, 0.7],
      },
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  });

  return { activeSection, sectionRefs };
}

// export function useParallax(value: MotionValue<number>) {
//   return useTransform(value, [600, 1200], [0, 150]);
// }
