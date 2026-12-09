"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollReveals() {
  const pathname = usePathname();
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
    const animations = new Set();
    let observer;
    function stop() {
      observer?.disconnect();
      animations.forEach(animation => animation.cancel());
      animations.clear();
    }
    function start() {
      stop();
      if (preference.matches) return;
      const seen = new WeakSet();
      observer = new IntersectionObserver(entries => {
        entries.forEach(({target, isIntersecting}) => {
          if (!isIntersecting || seen.has(target)) return;
          seen.add(target);
          observer.unobserve(target);
          if (target.contains(document.activeElement)) return;
          const siblings = target.parentElement?.children;
          const index = siblings ? Array.from(siblings).indexOf(target) : 0;
          const stagger = target.matches(".career li, .other li, .funnel li");
          const animation = target.animate(
            [{opacity: 0.35, transform: "translateY(10px)"}, {opacity: 1, transform: "translateY(0)"}],
            {duration: 520, delay: stagger ? Math.min(index, 4) * 55 : 0,
             easing: "cubic-bezier(.2,.65,.3,1)", fill: "backwards"}
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        });
      }, {threshold: 0, rootMargin: "0px 0px -24px 0px"});
      document.querySelectorAll(".content section > h2, .content section > p, .feature, .job, .career li, .other li, .caseLine, .about, .tableWrap").forEach(element => {
        // Already-visible content stays still, including restored scroll positions.
        if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
      });
    }
    const focus = () => {
      animations.forEach(animation => {
        if (animation.effect?.target?.contains(document.activeElement)) animation.finish();
      });
    };
    start();
    preference.addEventListener("change", start);
    document.addEventListener("focusin", focus);
    return () => { stop(); preference.removeEventListener("change", start); document.removeEventListener("focusin", focus); };
  }, [pathname]);
  return null;
}
