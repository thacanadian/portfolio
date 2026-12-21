"use client";
import { useEffect, useRef } from "react";

export default function MobileMenu() {
  const ref = useRef(null);
  useEffect(() => {
    const closeOutside = event => {
      if (ref.current?.open && !ref.current.contains(event.target)) ref.current.open = false;
    };
    const escape = event => {
      if (event.key === "Escape" && ref.current?.open) {
        ref.current.open = false;
        ref.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <details className="mobileMenu" ref={ref}>
      <summary>Menu <span aria-hidden="true">⌄</span></summary>
      <nav aria-label="Mobile portfolio" onClick={event => {
        if (event.target.closest("a")) ref.current.open = false;
      }}>
        <a href="/#work">Work</a><a href="/#experience">Experience</a>
        <a href="/#about">About</a><a href="/#contact">Contact</a>
        <a href="/projects">Project archive</a><a href="/resume">Résumé</a>
      </nav>
    </details>
  );
}
