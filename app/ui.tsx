"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowLeft,
  Menu,
  X,
  ChevronDown,
  Pause,
  Play,
} from "lucide-react";
import { company, pages, url, platforms } from "./data";
export function Logo() {
  return (
    <Link href="/" className="logo" aria-label={company + " home"}>
      <b>DCL</b>
      <span>
        Dr. Chatterjees
        <br />
        Laboratories
      </span>
    </Link>
  );
}
export function Header() {
  const path = usePathname(),
    [open, set] = useState(false);
  function close() {
    set(false);
    document
      .querySelectorAll("header details")
      .forEach((e) => e.removeAttribute("open"));
  }
  useEffect(() => {
    close();
    function outside(e: Event) {
      if (!e.composedPath().includes(document.querySelector("header")!))
        close();
    }
    document.addEventListener("click", outside);
    return () => document.removeEventListener("click", outside);
  }, [path]);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
    >
      <div className="wrap flex items-center justify-between">
        <Logo />
        <nav className={open ? "shown" : ""}>
          {[1, 2, 3, 8, 9].map((i) => (
            <div className="relative flex items-center" key={i}>
              <Link
                aria-current={path === url(i) ? "page" : undefined}
                href={url(i)}
              >
                {pages[i][1]}
              </Link>
              {i < 4 && (
                <details name="navigation">
                  <summary aria-label={"More " + pages[i][1]}>
                    <ChevronDown size={16} />
                  </summary>
                  <aside>
                    {(i === 1
                      ? [1, 8]
                      : i === 2
                        ? [2, 4, 5, 6, 7]
                        : platforms
                    ).map((n) => (
                      <Link key={n} href={url(n)}>
                        {pages[n][1]}
                      </Link>
                    ))}
                    {i === 2 && (
                      <Link href="/contact?type=collaboration#form">
                        Collaborate
                      </Link>
                    )}
                  </aside>
                </details>
              )}
            </div>
          ))}
        </nav>
        <button
          className="mobile"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function Hero({ i }: { i: number }) {
  const [k, step] = useState(0),
    [auto, play] = useState(false),
    slides = [0, 5, 7],
    n = i || slides[k],
    p = pages[n];
  useEffect(() => {
    if (!i && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      play(true);
  }, [i]);
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => {
      if (!document.hidden) step((j) => (j + 1) % 3);
    }, 8500);
    return () => clearInterval(t);
  }, [auto]);
  function go(j: number) {
    play(false);
    step((j + 3) % 3);
  }
  return (
    <section
      className={"hero " + (!i ? "home" : "")}
      aria-label="Introduction"
      onFocus={(e) => {
        if (!(e.target as HTMLElement).closest(".controls")) play(false);
      }}
    >
      <picture className="contents" key={n}>
        {!i && !k && <source media="(max-width: 760px)" srcSet="/7.webp" />}
        <Image
          src={"/" + n + ".webp"}
          alt=""
          fill
          unoptimized
          loading="eager"
          fetchPriority="high"
        />
      </picture>
      <div className="wrap">
        <div className="copy" key={n}>
          {!i && (
            <small>
              {n ? (
                p[1]
              ) : (
                <span>
                  {company}
                  <span className="min-[761px]:hidden"> (DCL)</span>
                </span>
              )}
            </small>
          )}
          <h1>{p[2]}</h1>
          <p>{p[3]}</p>
          {(!i || platforms.includes(i)) && (
            <div className="flex flex-wrap gap-3 mt-6">
              <Link
                className="btn white"
                href={i ? "/contact?topic=" + p[0] + "#form" : url(n || 3)}
              >
                {i
                  ? "Request information"
                  : n
                    ? "Explore platform"
                    : "Explore our technologies"}{" "}
                <ArrowRight size={18} />
              </Link>
              <Link className="btn ghost" href={i ? "#model" : "/about"}>
                {i ? "Explore in 3D" : "Discover DCL"} →
              </Link>
            </div>
          )}
        </div>
        {!i && (
          <div className="controls">
            <div>
              {slides.map((s, j) => (
                <button
                  key={j}
                  aria-label={"Slide " + (j + 1)}
                  aria-pressed={j === k}
                  onClick={() => go(j)}
                />
              ))}
            </div>
            <button
              aria-label={auto ? "Pause" : "Play"}
              onClick={() => play(!auto)}
            >
              {auto ? <Pause /> : <Play />}
            </button>
            <button aria-label="Previous" onClick={() => go(k - 1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next" onClick={() => go(k + 1)}>
              <ArrowRight />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
