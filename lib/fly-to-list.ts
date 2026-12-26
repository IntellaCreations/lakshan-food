import { gsap, motionOk } from "./gsap";

/**
 * Sends a copy of the pack from where it was added to the List button, then bumps the button.
 * `from` is any element inside a [data-fly-root] that also holds a [data-fly] pack.
 */
export function flyToList(from: Element) {
  const target = [...document.querySelectorAll<HTMLElement>("[data-list-target]")].find((el) => el.offsetParent !== null || el.getClientRects().length);
  if (!target || !motionOk()) return;
  const bump = () =>
    gsap.fromTo(target, { scale: 1.18 }, { scale: 1, duration: 0.7, ease: "elastic.out(1.1,.4)", overwrite: true, clearProps: "scale" });

  const art = from.closest("[data-fly-root]")?.querySelector("[data-fly] svg, [data-fly] img, svg[data-fly]");
  if (!art) return void bump();

  const a = art.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const ghost = document.createElement("div");
  ghost.setAttribute("aria-hidden", "true");
  Object.assign(ghost.style, {
    position: "fixed", left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`,
    zIndex: "60", pointerEvents: "none",
  });
  const copy = art.cloneNode(true) as SVGElement;
  copy.setAttribute("style", "width:100%;height:100%");
  ghost.append(copy);
  document.body.append(ghost);

  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  gsap
    .timeline({ onComplete: () => { ghost.remove(); bump(); } })
    .to(ghost, { x: dx, duration: 0.75, ease: "power1.in" }, 0)
    .to(ghost, { y: dy, duration: 0.75, ease: "back.in(1.3)" }, 0)
    .to(ghost, { scale: 24 / a.width, rotation: dx > 0 ? 200 : -200, duration: 0.75, ease: "power2.in" }, 0);
}
