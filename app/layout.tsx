import "@fontsource-variable/manrope/index.css";
import "./style.css";
import Link from "next/link";
import { Header, Logo } from "./ui";
import { base } from "./meta";
import { company, pages, url } from "./data";
export const metadata = { metadataBase: new URL(base) };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="sr-only focus:not-sr-only" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <footer>
          <div className="wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <Logo />
            {[
              ["Explore", 0, 1, 2, 8],
              ["Technologies", 4, 5, 6, 7],
              ["Connect", 9],
            ].map(([title, ...ids]) => {
              const links = (
                <>
                  {" "}
                  {ids.map((n) => (
                    <Link key={n} href={url(+n)}>
                      {pages[+n][1]}
                    </Link>
                  ))}
                  {title === "Connect" && (
                    <Link href="/contact?type=collaboration#form">
                      Research collaboration
                    </Link>
                  )}
                </>
              );
              return (
                <div key={title}>
                  <div className="footer-wide">
                    <strong>{title}</strong>
                    {links}
                  </div>
                  <details className="footer-fold">
                    <summary>
                      {title === "Explore"
                        ? "Quick links"
                        : title === "Technologies"
                          ? "Our technologies"
                          : "Contact us"}
                    </summary>
                    {links}
                  </details>{" "}
                </div>
              );
            })}
          </div>
          <div className="wrap fine">
            © {company} · Illustrative equipment, portraits and branding are
            concept assets pending approval.
          </div>
        </footer>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: company,
              alternateName: "DCL",
              url: base,
            }).replaceAll("<", "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
