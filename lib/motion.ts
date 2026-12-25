/* Shared by the root layout (a server component) and the motion switch (a
   client component), so it lives in a plain module: a server component cannot
   read constants out of a "use client" file. */

/** localStorage key that remembers "Pause animations". */
export const MOTION_KEY = "vibrant-motion";

/** Runs inline at the top of <body>, before anything is painted, so a page
    opened with motion already switched off never starts moving. Waiting for
    hydration instead let every loop run until the scripts had loaded, which on
    a slow connection is several seconds. */
export const MOTION_BOOT_SCRIPT = `try{if(localStorage.getItem(${JSON.stringify(
  MOTION_KEY
)})==="off")document.documentElement.dataset.motion="off"}catch(e){}`;
