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
  "Understanding the Science of Flow",
  "Studying Red Blood Cell Preservation",
  "Real-Time Avian Embryo Monitoring",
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
        title="Studying Life Under Physical Forces"
        body="DCL studies how gravity and flow influence living systems. Our 3D clinostat changes a sample’s orientation relative to gravity. Our parallel plate flow chamber lets researchers vary the shear stress on a layer of cells."
      />
      <Feature
        n={-1}
        label="Featured research"
        title="Microgravity Research"
        body="How do cells associate in three dimensions? Explore how simulated microgravity helps researchers study cell culture and tissue development."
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
function Strip({ labels }: { labels: readonly string[] }) {
  return (
    <div className="s-strip">
      {labels.map((label, j) => {
        const Icon = [Microscope, FlaskConical, Network, Layers, Target, Leaf][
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
        body="DCL builds devices that change physical conditions or record how they vary over time. Our clinostat changes a sample’s orientation, while the flow chamber varies shear stress. We also study red blood cell storage and monitor four physical signals during avian development."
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
                <p>{pages[i][3]}</p>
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
          <small>The DCL approach</small>
          <h2>Why Our Technologies Matter</h2>
        </div>
        <Strip
          labels={[
            "Original research",
            "Physical forces",
            "Biodevice design",
            "Research applications",
          ]}
        />
      </div>
      <Partner i={3} />
    </div>
  );
}
const areas = [
  [
    "Atherosclerosis research",
    "Aneurysm studies",
    "Endothelial cell research",
    "Vascular remodelling",
  ],
  [
    "Red cell integrity",
    "Biochemical changes",
    "Cell quality",
    "Preservation strategies",
  ],
  ["Heartbeat", "Oxygen levels", "Hydrogen sulphide", "Eggshell temperature"],
];
const signals = [
  "Tracking changes in embryonic heart activity.",
  "Following oxygen levels during development.",
  "Monitoring H₂S levels alongside other signals.",
  "Recording temperature at the shell surface.",
];
function AreaCards({ i }: { i: number }) {
  return (
    <div className="area-cards">
      {areas[i - 5].map((title, j) => {
        const Icon = (
          i === 7
            ? [HeartPulse, Wind, FlaskConical, Thermometer]
            : [Activity, Droplet, Network, Scan]
        )[j];
        return (
          <article key={title}>
            <div
              style={{
                backgroundPosition:
                  "center " + (((i - 5) * 4 + j) * 100) / 11 + "%",
              }}
            />
            <section>
              <Icon />
              <h3>{title}</h3>
              {i === 7 && <p>{signals[j]}</p>}
            </section>
          </article>
        );
      })}
    </div>
  );
}
const specs = [
  [
    ["Device", "Two-axis 3D clinostat"],
    ["Principle", "Simulated microgravity through controlled rotation"],
    ["DCL reported value", "Approximately 10⁻³ g at the centre, time-averaged"],
    ["Applications", "Cell culture and tissue engineering"],
  ],
  [
    ["System", "Parallel plate flow chamber"],
    ["Physical force", "Fluid shear stress"],
    ["Sample", "A single layer of cells"],
    ["Research focus", "Endothelial response and vascular biology"],
  ],
  [
    ["Material", "Donated red blood cells"],
    ["Focus", "Physical damage and biochemical changes"],
    ["Research goal", "Preserve cell quality during storage"],
    ["Design priorities", "Affordability and practical use in blood banks"],
  ],
  [
    ["Model", "Developing avian embryo"],
    ["Measurements", "Heartbeat, oxygen, H₂S and eggshell temperature"],
    ["Data", "Four simultaneous signals"],
    ["Applications", "Embryology and poultry research"],
  ],
];
export function Technology({ i }: { i: number }) {
  const j = i - 4,
    d = details[j];
  return (
    <div className="science">
      <Focus
        tag={i === 6 ? "The need" : "About " + pages[i][1]}
        title={
          [
            "A Platform for Microgravity Research",
            "A Dedicated Platform for Flow-Based Research",
            "Understanding Blood Storage",
            "Real-Time Insights into Embryonic Development",
          ][j]
        }
        body={d[1]}
      />
      {i !== 4 && (
        <Feature
          n={i - 5}
          label={["", "Key technology", "Our approach", "Our technology"][j]}
          title={d[2]}
          body={d[3]}
          href="#technical"
          action={
            i === 6 ? "Explore research priorities" : "View technical details"
          }
        />
      )}
      <section id="model" className="topic-panel">
        <div className="wrap">
          <Model i={i} />
          <div>
            <small>
              {i === 4 ? "How it works" : "Interactive illustration"}
            </small>
            <h2>{i === 4 ? d[2] : d[6]}</h2>
            <p>{i === 4 ? d[3] : d[7]}</p>
          </div>
        </div>
      </section>
      {i === 4 && (
        <section className="wrap s-block">
          <small>Microgravity research</small>
          <h2>{d[6]}</h2>
          <p>{d[7]}</p>
          <Strip
            labels={[
              "3D cell culture",
              "Cell association",
              "Nutrient exchange",
              "Waste removal",
              "Cell environments",
              "Tissue development",
            ]}
          />
        </section>
      )}
      {i === 5 && (
        <section className="wrap flow-science">
          <div>
            <small>Understanding the science</small>
            <h2>How Fluid Shear Stress Influences Life</h2>
            <Photo n={5} />
          </div>
          <dl>
            {[
              [
                "Fluid shear stress",
                "The tangential force exerted by moving fluid on a surface.",
              ],
              [
                "Vascular remodelling",
                "Changes in the structure of blood vessels over time.",
              ],
              [
                "Endothelial response",
                "How cells lining a vessel respond to changing flow.",
              ],
            ].map(([q, a]) => (
              <div key={q}>
                <dt>{q}</dt>
                <dd>{a}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {i === 6 && (
        <div className="wrap">
          <Strip labels={d[5]} />
        </div>
      )}
      <section className="wrap s-block" id="applications">
        <small>
          {i === 7 ? "Key monitoring parameters" : "Research applications"}
        </small>
        <h2>
          {
            [
              "Applications in Life Sciences",
              "Vascular and Cellular Research",
              "Research into Red Cell Preservation",
              "Four Measurements of Embryonic Development",
            ][j]
          }
        </h2>
        {i === 4 ? (
          <Fields ids={[3, 1, 2, 7, 4, 8]} compact />
        ) : (
          <AreaCards i={i} />
        )}
      </section>
      {i === 7 && (
        <div className="wrap">
          <Strip
            labels={[
              "Poultry research",
              "Embryology",
              "Growth and development",
              "Hatching quality",
              "Livestock research",
            ]}
          />
        </div>
      )}
      <section className="wrap tech-spec" id="technical">
        {i === 7 ? <Photo n={3} /> : <div className="spec-image" />}
        <div>
          <small>
            {i === 6 ? "Research priorities" : "Technical overview"}
          </small>
          <dl>
            {specs[j].map(([key, value], idx) => {
              const Icon = [Settings, Orbit, Activity, Layers][idx];
              return (
                <div key={key}>
                  <dt>
                    <Icon />
                    {key}
                  </dt>
                  <dd>{value}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>
      {i === 6 && (
        <section className="wrap s-advantage">
          <h2>Goals for Blood Storage Research</h2>
          <ul>
            {[
              "Understand changes in stored cells",
              "Maintain red blood cell quality",
              "Investigate ways to extend shelf life",
            ].map((x) => (
              <li key={x}>
                <Check size={18} />
                {x}
              </li>
            ))}
          </ul>
        </section>
      )}
      <Partner i={i} />
    </div>
  );
}
