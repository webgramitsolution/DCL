import Link from "next/link";
import {
  Orbit,
  Waves,
  Droplet,
  Egg,
  Ribbon,
  Network,
  Layers,
  Pill,
  Satellite,
  CircleDot,
  Dna,
  HeartPulse,
  Wind,
  FlaskConical,
  Thermometer,
  Microscope,
  Leaf,
  Target,
  ArrowRight,
  Check,
  Activity,
  Settings,
  Scan,
  Bird,
} from "lucide-react";
import { fields, fieldUrl, researchNav } from "./fields";
import { details, pages, platforms, url } from "./data";
import Model from "./model";

const icons = [
  Orbit,
  Ribbon,
  Network,
  Layers,
  Pill,
  Satellite,
  CircleDot,
  Dna,
  Egg,
];
const devices = [Orbit, Waves, Droplet, Bird];
const names = ["Gravisolutions", "Fluidics", "Blood Storage", "Avian"];
const titles = [
  "Simulating Microgravity for Life Sciences",
  "Understanding Life Through the Science of Flow.",
  "Rethinking Blood Preservation.",
  "Real-Time Monitoring of Avian Embryonic Development.",
];
const art = [
  "/research-orbit.webp",
  "/2.webp",
  "/8.webp",
  "/lab.webp",
  "/9.webp",
  "/earth.webp",
  "/2.webp",
  "/8.webp",
  "/hero-7.webp",
];
function Tabs({ active = -1 }: { active?: number }) {
  return (
    <div className="field-bar">
      <div className="wrap field-tabs">
        <Link
          href="/research"
          aria-current={active === -1 ? "page" : undefined}
        >
          Overview
        </Link>
        {[...researchNav.slice(0, 6), ...(active > 5 ? [active] : [])].map(
          (n) => (
            <Link
              key={n}
              href={fieldUrl(n)}
              aria-current={active === n ? "page" : undefined}
            >
              {n === 2 ? "Stem Cells" : fields[n][1]}
            </Link>
          ),
        )}
      </div>
    </div>
  );
}
function Photo({ n }: { n: number }) {
  return (
    <div
      className="study-photo"
      style={{ backgroundPosition: "center " + 20 * n + "%" }}
    />
  );
}
function Feature({
  n,
  title,
  body,
  label,
  href,
  action,
}: {
  n: number;
  title: string;
  body: string;
  label: string;
  href: string;
  action: string;
}) {
  return (
    <section className="s-feature">
      {n >= 0 ? (
        <Photo n={n} />
      ) : (
        <div
          className="study-photo"
          style={{
            backgroundImage:
              "url(" + (n===-1?"/research-orbit.webp":n===-3?"/hero-5.webp":n===-4?"/hero-7.webp":"/lab.webp") + ")",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      )}
      <div className="wrap">
        <div>
          <small>{label}</small>
          <h2>{title}</h2>
          <p>{body}</p>
          <Link className="btn white" href={href}>
            {action}
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
function Partner({ i = 2 }: { i?: number }) {
  return (
    <Feature
      n={[ -2,4,-1,-3,-2,-4 ][i-2]}
      title={
        i === 2
          ? "Partner for Research and Innovation"
          : i === 3
            ? "Explore Applications for Your Research"
            : ["Explore Simulated Microgravity","Discuss Flow-Based Research","Partner in Blood Storage Research","Explore Avian Research"][i-4]
      }
      label="Collaborate with DCL"
      body="Tell us about your research question, your institution and the kind of collaboration you have in mind."
      href={
        "/contact?type=collaboration" +
        (i >= 4 ? "&topic=" + pages[i][0] : "") +
        "#form"
      }
      action="Get in touch"
    />
  );
}
function Focus({
  tag,
  title,
  body,
}: {
  tag: string;
  title: string;
  body: string;
}) {
  return (
    <section className="wrap s-focus">
      <div>
        <small>{tag}</small>
        <h2>{title}</h2>
      </div>
      <p>{body}</p>
    </section>
  );
}
function Fields({
  ids = [1, 2, 3, 4, 5, 6, 7, 8],
  compact = false,
}: {
  ids?: number[];
  compact?: boolean;
}) {
  return (
    <div className={"field-grid" + (compact ? " compact-fields" : "")}>
      {ids.map((n) => {
        const Icon = icons[n];
        return (
          <Link key={n} href={fieldUrl(n)}>
            <div
              className="field-art"
              style={{
                backgroundPosition: "center " + ((n - 1) * 100) / 7 + "%",
              }}
            />
            <div className="field-text">
              <Icon />
              <h3>{fields[n][1]}</h3>
              {!compact && <p>{fields[n][2]}</p>}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
export function Research() {
  return (
    <div className="science">
      <Tabs />
      <Focus
        tag="Our research focus"
        title="Using Physical Forces for Breakthroughs in Biotechnology."
        body="At DCL, we study how gravity, fluid flow and other physical forces influence living systems. Our research explores what these forces mean for cell culture, tissue engineering, drug discovery and blood preservation."
      />
      <Feature
        n={-1}
        label="Featured research"
        title="Microgravity Research"
        body="Studying how simulated microgravity affects cells, tissues and the way cells come together in three dimensions."
        href={fieldUrl(0)}
        action="Explore microgravity"
      />
      <section className="wrap s-block">
        <small>Key research applications</small>
        <h2>Diverse Applications Across Life Sciences</h2>
        <Fields />
      </section>
      <section className="s-block">
        <div className="wrap">
          <small>Our technologies</small>
          <h2>Explore DCL Platforms</h2>
        </div>
        <div className="wrap four-tech">
          {platforms.map((j) => (
            <Link
              key={j}
              href={url(j)}
              style={{
                backgroundImage:
                  "linear-gradient(0deg,#00132efc,transparent),url(/" +
                  j +
                  ".webp)",
              }}
            >
              {pages[j][1]}
              <ArrowRight />
            </Link>
          ))}
        </div>
      </section>
      <Partner/>
    </div>
  );
}
export function TopicPage({ n }: { n: number }) {
  const f = fields[n],
    dev = n === 8 ? 7 : 4;
  return (
    <main id="main" className="science">
      <section
        className="topic-hero"
        style={{
          backgroundImage:
            "linear-gradient(90deg,#00152f 8%,#001a38ed 35%,#00152f33 90%),url(" +
            art[n] +
            ")",
        }}
      >
        <div className="wrap">
          <small>Research &amp; Innovation</small>
          <h1>{f[1]}</h1>
          <p>{f[2]}</p>
        </div>
      </section>
      <Tabs active={n} />
      <Focus tag="Research focus" title={f[3]} body={f[4]} />
      <section className="topic-panel">
        <div className="wrap">
          {n===0||n===8?<Model i={dev}/>:<div aria-hidden="true" className="topic-image" style={{backgroundImage:"url("+art[n]+")"}}/>}
          <div>
            <small>{pages[dev][1]}</small>
            <h2>{f[5]}</h2>
            <p>{f[6]}</p>
            <Link className="btn" href={url(dev)}>
              Explore {names[dev - 4]} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="wrap s-block">
        <small>Related research</small>
        <h2>Explore Other Applications</h2>
        <Fields
          ids={
            [
              [3, 2, 4, 5],
              [8, 3, 2, 6],
              [3, 6, 1, 7],
              [2, 6, 8, 1],
              [7, 5, 2, 1],
              [7, 4, 8, 3],
              [2, 3, 7, 1],
              [4, 2, 5, 3],
              [1, 3, 5, 2],
            ][n]
          }
        />
      </section>
      <Partner />
    </main>
  );
}
function Strip({ labels, advantage=false }: { labels: readonly string[]; advantage?:boolean }) {
  return (
    <div className="s-strip">
      {labels.map((label, j) => {
        const Icon = advantage ? [Microscope,Layers,Leaf,Target][j] : [Microscope, FlaskConical, Network, Layers, Target, Leaf][
          j
        ];
        return (
          <div key={label}>
            <Icon />
            {label}
          </div>
        );
      })}
    </div>
  );
}
export function TechIndex() {
  return (
    <div className="science">
      <Focus
        tag="Technology overview"
        title="From Physical Forces to Biotechnology Solutions"
        body="DCL develops bioengineering technologies based on original research in microgravity, fluid dynamics, blood preservation and avian embryology."
      />
      <div className="wrap tech-list">
        {platforms.map((i, j) => {
          const Icon = devices[j];
          return (
            <Link key={i} href={url(i)}>
              <div
                className="tech-art"
                style={{
                  backgroundImage: "url(/" + ["3", "5", "6", "7"][j] + ".webp)",
                }}
              />
              <Icon />
              <div>
                <small>{pages[i][1]}</small>
                <h2>{titles[j]}</h2>
                <p>{["A 3D clinostat simulates microgravity on the laboratory table at approximately 10⁻³ g, averaged over time.","Study how fluid shear stress affects cells lining blood vessels.","Explore storage lesions and the quality and shelf life of stored red blood cells.","Track heartbeat, oxygen, H₂S and eggshell temperature during avian development."][j]}</p>
                <span className="btn white">
                  Explore {names[j]} <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
      <div className="wrap s-advantage">
        <div>
          <small>The DCL advantage</small>
          <h2>Why Our Technologies Matter</h2>
        </div>
        <Strip advantage
          labels={[
            "Research-driven development", "Non-chemical approach", "Sustainable biotechnology", "Real-world applications",
          ]}
        />
      </div>
      <Partner i={3} />
    </div>
  );
}
