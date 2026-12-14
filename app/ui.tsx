"use client";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { fields, fieldUrl, researchNav } from "./fields";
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
      <Image
        src="/dcl-logo.webp"
        alt={company}
        width={2048}
        height={686}
        unoptimized
        loading="eager"
      />
    </Link>
  );
}
export function Header() {
  const path = usePathname(),
    [open, set] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const navigation = (
    <nav aria-label="Main navigation">
      {[1, 2, 3, 8, 9].map((i) => (
        <div className="relative flex items-center" key={i}>
          <Link
            aria-current={
              path === url(i) || (i === 2 && path.startsWith("/research/"))
                ? "page"
                : undefined
            }
            href={url(i)}
          >
            {pages[i][1]}
          </Link>
          {i < 4 && (
            <details name="navigation">
              <summary aria-label={"More " + pages[i][1]}>
                <ChevronDown size={16} />
              </summary>
              <aside className={i === 2 ? "research-menu" : undefined}>
                {(i === 1 ? [1, 8] : i === 2 ? [2] : platforms).map((n) => (
                  <Link key={n} href={url(n)}>
                    {i === 2 ? "Research Overview" : pages[n][1]}
                  </Link>
                ))}
                {i === 2 &&
                  researchNav.map((j) => (
                    <Link
                      key={j}
                      href={fieldUrl(j)}
                      aria-current={path === fieldUrl(j) ? "page" : undefined}
                    >
                      {fields[j][1]}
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
  );
  function close() {
    drawer.current?.close();
    set(false);
    document
      .querySelectorAll("header details")
      .forEach((e) => e.removeAttribute("open"));
  }
  useEffect(() => {
    close();
    const desktop = matchMedia("(min-width: 1051px)");
    desktop.addEventListener("change", close);
    function outside(e: Event) {
      if (!e.composedPath().includes(document.querySelector("header")!))
        close();
    }
    document.addEventListener("click", outside);
    return () => {
      document.removeEventListener("click", outside);
      desktop.removeEventListener("change", close);
    };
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
        {navigation}
        <button
          className="mobile"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-haspopup="dialog"
          onClick={() => {
            drawer.current?.showModal();
            set(true);
          }}
        >
          <Menu />
        </button>
      </div>
      <dialog
        id="mobile-menu"
        ref={drawer}
        aria-label="Site menu"
        onCancel={close}
        onClick={(e) => {
          if (
            e.target === e.currentTarget &&
            e.clientX >= e.currentTarget.getBoundingClientRect().right
          )
            close();
        }}
      >
        <div className="drawer-head">
          <Logo />
          <button aria-label="Close menu" onClick={close}>
            <X />
          </button>
        </div>
        <Link
          className="drawer-home"
          href="/"
          aria-current={path === "/" ? "page" : undefined}
        >
          Home
        </Link>
        {open && navigation}
      </dialog>
    </header>
  );
}
const homeCopy = [
  [
    "Engineering the Forces",
    "That Shape Life.",
    "We build devices to study how",
    "gravity and flow affect cells.",
  ],
  [
    "How Cells Respond",
    "to Fluid Flow",
    "Our flow chamber lets researchers",
    "vary shear stress on a layer of cells.",
  ],
  [
    "Tracking Development",
    "Inside the Egg",
    "Monitor heartbeat, oxygen, H₂S",
    "and eggshell temperature together.",
  ],
] as const;

export function Hero({ i }: { i: number }) {
  const [k, step] = useState(0),
    [auto, play] = useState(false),
    slides = [0, 5, 7],
    n = i || slides[k],
    p = pages[n],
    copy = homeCopy[k];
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
      <Image
        key={n}
        src={([0, 5, 7].includes(n) ? "/hero-" : "/") + n + ".webp"}
        alt=""
        fill
        unoptimized
        priority
      />
      <div className="wrap">
        <div className="copy" key={n}>
          {!i && <small>{n ? p[1] : company}</small>}
          <h1>
            {i ? (
              p[2]
            ) : (
              <>
                {copy[0]}
                <br />
                {copy[1]}
              </>
            )}
          </h1>
          <p>
            {i ? (
              p[3]
            ) : (
              <>
                {copy[2]}
                <br />
                {copy[3]}
              </>
            )}
          </p>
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
