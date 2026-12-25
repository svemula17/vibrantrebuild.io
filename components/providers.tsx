"use client";

import { MotionConfig } from "framer-motion";
import { useMotionOff, useRestoreMotionChoice } from "@/components/motion-toggle";

/* Honors prefers-reduced-motion for every framer-motion animation in the
   tree, the CSS guard in globals.css cannot reach framer's JS-driven
   transforms. The site's own "Pause animations" switch counts the same way:
   with it off, framer is told to reduce whatever the system setting says. */
export function Providers({ children }: { children: React.ReactNode }) {
  useRestoreMotionChoice();
  const off = useMotionOff();
  return <MotionConfig reducedMotion={off ? "always" : "user"}>{children}</MotionConfig>;
}
