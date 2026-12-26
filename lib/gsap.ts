import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, DrawSVGPlugin);

/** Every scroll scene is wrapped in this query, so reduced-motion visitors get a still page. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const motionOk = () => window.matchMedia(MOTION_OK).matches;

export { gsap, ScrollTrigger, SplitText, useGSAP };
