"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function ScrollReveals() {
  const pathname = usePathname();
  const progress = useRef(null);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
    const animations = new Set();
    let observer;
    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = "scaleX(" + (height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0) + ")";
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(updateProgress); };
    window.addEventListener("scroll", onScroll, {passive:true});
    window.addEventListener("resize", onScroll);
    updateProgress();
    function stop() {
      observer?.disconnect();
      animations.forEach(animation => animation.cancel());
      animations.clear();
    }
    function start() {
      stop();
      if (preference.matches || window.matchMedia("(max-width: 900px), (pointer: coarse)").matches) return;
      const seen = new WeakSet();
      observer = new IntersectionObserver(entries => {
        entries.forEach(({target, isIntersecting}) => {
          if (!isIntersecting || seen.has(target)) return;
          seen.add(target);
          observer.unobserve(target);
          if (target.contains(document.activeElement)) return;
          const siblings = target.parentElement?.children;
          const index = siblings ? Array.from(siblings).indexOf(target) : 0;
          const stagger = target.matches(".career li, .other li, .funnel li, .feature > p, .caseLine");
          const image = target.matches("figure, .about > img");
          const animation = target.animate(
            image ? [{opacity: .25, clipPath: "inset(0 0 14% 0)", transform: "translateY(12px)"}, {opacity: 1, clipPath: "inset(0 0 0% 0)", transform: "translateY(0)"}] : [{opacity: .2, transform: "translateY(12px)"}, {opacity: 1, transform: "translateY(0)"}],
            {duration: image ? 850 : 650, delay: stagger ? Math.min(index, 4) * 85 : 0,
             easing: "cubic-bezier(.2,.65,.3,1)", fill: "backwards"}
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        });
      }, {threshold: 0, rootMargin: "0px 0px -24px 0px"});
      document.querySelectorAll(".content section > h2, .content section > p, .feature > h3, .feature > p, .feature > a, .feature > div, .feature > .status, .funnel li, figure, .job, .career li, .other li, .caseLine, .about > img, .about > div, .tableWrap").forEach(element => {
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
    return () => { stop(); cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); preference.removeEventListener("change", start); document.removeEventListener("focusin", focus); };
  }, [pathname]);
  return <div ref={progress} aria-hidden="true" className="readingProgress" />;
}
