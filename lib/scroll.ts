import type Lenis from "lenis";

let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => {
  lenis = l;
};

/** Scrolls smoothly when smooth scrolling is on, and jumps when it is not. */
export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y, { duration: 1.1 });
  else window.scrollTo({ top: y });
}

export function scrollToElement(el: Element, offset = 0) {
  scrollToY(el.getBoundingClientRect().top + window.scrollY - offset);
}
