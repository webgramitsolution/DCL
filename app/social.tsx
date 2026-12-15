"use client";
import { usePathname } from "next/navigation";
export function MobileSocial({
  origin,
  linkedin,
  twitter,
}: {
  origin: string;
  linkedin?: string;
  twitter?: string;
}) {
  const path = usePathname();
  const share = encodeURIComponent(new URL(path, origin).href);
  const links = [
    {
      name: "LinkedIn",
      profile: linkedin,
      share: "https://www.linkedin.com/sharing/share-offsite/?url=" + share,
      icon: (
        <>
          <circle cx="4" cy="4" r="2.25" />
          <path d="M2 8h4v14H2zm7 0h4v2c1-1.7 2.5-2.4 4.5-2.4C21 7.6 22 10 22 14v8h-4.2v-7.4c0-2.1-.5-3.3-2.2-3.3s-2.5 1.3-2.5 3.3V22H9z" />
        </>
      ),
    },
    {
      name: "Twitter (X)",
      profile: twitter,
      share: "https://twitter.com/intent/tweet?url=" + share,
      icon: (
        <path
          fillRule="evenodd"
          d="M1 2h6.8l5.4 7.1L19.4 2H22l-7.6 8.7L23 22h-6.8l-5.9-7.8L3.5 22H1l8.1-9.4L1 2Zm3.6 1.8 12.5 16.4h2.3L6.9 3.8Z"
        />
      ),
    },
  ];
  return (
    <span className="mobile-social">
      {links.map((item) => {
        const label = item.profile
          ? "DCL on " + item.name
          : "Share this page on " + item.name;
        return (
          <a
            href={item.profile || item.share}
            key={item.name}
            target="_blank"
            rel="noopener noreferrer"
            title={label}
            aria-label={label}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="currentColor"
            >
              {item.icon}
            </svg>
          </a>
        );
      })}
    </span>
  );
}
