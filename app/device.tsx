import Link from "next/link";
import {
  ArrowRight,
  Download,
  Users,
  FlaskConical,
  RefreshCw,
  Network,
  Layers,
  Leaf,
  Waves,
  HeartPulse,
  Settings,
  Activity,
  Droplet,
  Bird,
  Dna,
  ChartColumn,
  ShieldCheck,
  Check,
  Orbit,
  Wind,
  Thermometer,
  Microscope,
} from "lucide-react";
import { pages, url, details } from "./data";
import { fieldUrl } from "./fields";
import Viewer from "./viewer";
type Rect = [number, number, number, number];
function Art({ i, r, cls = "" }: { i: number; r: Rect; cls?: string }) {
  const [x, y, w, h] = r;
  return (
    <div
      aria-hidden
      className={"art " + cls}
      style={{
        aspectRatio: w + "/" + h,
        backgroundImage: "url(/technology/" + i + ".webp)",
        backgroundSize: 102400 / w + "% auto",
        backgroundPosition:
          (x * 100) / (1024 - w) + "% " + (y * 100) / (1536 - h) + "%",
      }}
    />
  );
}
const heroes: Rect[] = [
  [463, 44, 560, 294],
  [511, 45, 512, 250],
  [445, 47, 578, 263],
  [460, 46, 563, 252],
];
const equipment: Rect[] = [
  [44, 479, 493, 214],
  [1, 426, 576, 203],
  [1, 444, 570, 184],
  [1, 429, 597, 214],
];
const labels = [
  [
    "3D Cell & Tissue Culture",
    "Natural Cell Association",
    "Media Exchange",
    "Waste Removal",
    "Cell Microenvironments",
    "Tissue Development",
  ],
  [
    "Atherosclerosis Research",
    "Aneurysm Studies",
    "Endothelial Cell Research",
    "Vascular Remodeling",
  ],
  [
    "RBC Integrity & Function",
    "Biochemical Changes",
    "Cell Stability",
    "Preservation Strategies",
  ],
  ["Heartbeat", "Oxygen Levels", "H₂S Levels", "Eggshell Temperature"],
];
const notes = [
  "Monitoring embryonic heart activity.",
  "Tracking oxygen availability.",
  "Following hydrogen sulphide levels during development.",
  "Recording the temperature at the shell surface.",
];
function Row({ items, icons }: { items: string[]; icons: (typeof Users)[] }) {
  return (
    <div className="device-row">
      {items.map((s, k) => {
        const Icon = icons[k];
        return (
          <div key={s}>
            <Icon />
            {s}
          </div>
        );
      })}
    </div>
  );
}
function Cards({ i }: { i: number }) {
  const j = i - 4;
  return (
    <div className="device-cards">
      {i === 4
        ? [
            "Tissue Engineering",
            "Cancer Research",
            "Stem Cell Research",
            "Protein Structural Analysis",
            "Drug Discovery",
            "Embryology",
          ].map((title, k) => (
            <Link key={title} href={fieldUrl([3, 1, 2, 7, 4, 8][k])}>
              <Art i={i} r={[[52, 208, 365, 517, 675, 832][k], 932, 142, 81]} />
              <h3>{title}</h3>
            </Link>
          ))
        : labels[j].map((s, k) => {
            const Icon = [
              [Activity, Network, Layers, Droplet],
              [Dna, Network, ShieldCheck, RefreshCw],
              [HeartPulse, Wind, FlaskConical, Thermometer],
            ][j - 1][k];
            return (
              <article key={s}>
                <Art
                  i={i}
                  r={
                    i === 5
                      ? [[51, 287, 527, 762][k], 957, 217, 51]
                      : i === 6
                        ? [[46, 285, 523, 746][k], 833, 214, 76]
                        : [[45, 282, 519, 752][k], 733, 221, 70]
                  }
                />
                <div>
                  <Icon />
                  <h3>{s}</h3>
                  {i === 7 && <p>{notes[k]}</p>}
                </div>
              </article>
            );
          })}
    </div>
  );
}
function Specs({ i }: { i: number }) {
  const data =
    i === 4
      ? [
          ["Device type", "Dual-axis 3D clinostat"],
          ["Time-averaged gravity", "Approximately 10⁻³ g at the centre"],
          ["Rotation axes", "Two perpendicular axes"],
          [
            "Applications",
            "Cell culture, tissue engineering and drug discovery",
          ],
        ]
      : [
          ["System", "Parallel plate flow chamber"],
          ["Physical force", "Fluid shear stress"],
          ["Sample", "A single layer of cells"],
          ["Applications", "Endothelial response and vascular biology"],
        ];
  return (
    <section className="wrap device-pair spec" id="technical">
      <Art i={i} r={i === 4 ? [53, 1065, 377, 159] : [52, 1112, 419, 165]} />
      <div>
        <small>Technical overview</small>
        <dl>
          {data.map(([k, v], n) => {
            const Icon = [Settings, Waves, Orbit, Layers][n];
            return (
              <div key={k}>
                <dt>
                  <Icon />
                  {k}
                </dt>
                <dd>{v}</dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
export default function Device({ i }: { i: number }) {
  const j = i - 4,
    p = pages[i],
    d = details[j],
    g = i === 4,
    f = i === 5,
    b = i === 6,
    a = i === 7;
  return (
    <div className={"device d" + i}>
      <section className="device-hero">
        <Art i={i} r={heroes[j]} />
        <div className="wrap">
          <small>{p[1]}</small>
          <h1>{p[2]}</h1>
          <p>
            {
              [
                "A 3D clinostat that simulates microgravity for biological research on Earth.",
                "A platform for studying hemodynamic forces and fluid shear stress in vascular and cellular research.",
                "A research platform for studying storage lesions and the quality and shelf life of stored red blood cells.",
                "Monitoring avian embryonic development through four simultaneous, real-time measurements.",
              ][j]
            }
          </p>
          <div className="device-actions">
            <Link
              className="btn white"
              href={"/contact?topic=" + p[0] + "#form"}
            >
              Request Information <ArrowRight />
            </Link>
            <a
              className="btn white"
              download
              href={"/technology/" + p[0] + ".pdf"}
            >
              Download Brochure <Download />
            </a>
          </div>
        </div>
      </section>
      <section className="wrap device-pair overview-text">
        <div>
          <small>
            {b
              ? "The need"
              : g
                ? "What is DCL Gravisolutions"
                : "About " + p[1]}
          </small>
          <h2>
            {
              [
                "A Platform for Microgravity Research.",
                "A Dedicated Platform for Flow-Based Research.",
                "Improving Blood Storage for Better Healthcare.",
                "Real-Time Insights into Embryonic Development.",
              ][j]
            }
          </h2>
        </div>
        <p>
          {
            [
              "DCL Gravisolutions uses a tabletop 3D clinostat to simulate aspects of microgravity. Its two axes rotate a sample so that the direction of gravity changes relative to it over time.",
              d[1],
              "Stored red blood cells can undergo structural and biochemical changes known collectively as storage lesions. DCL studies how physical forces could help preserve cell quality.",
              "DCL Avian tracks physical signals during embryonic development. Researchers can follow how these signals change as the embryo grows and investigate their relationship to hatching quality.",
            ][j]
          }
        </p>
      </section>
      <section
        className={"device-pair device-feature " + (g ? "wrap pale" : "")}
      >
        <div className="equipment">
          <Art i={i} r={equipment[j]} />
          <Viewer i={i} />
        </div>
        <div>
          <small>
            {
              [
                "How it works",
                "Key technology",
                "Our approach",
                "Our technology",
              ][j]
            }
          </small>
          <h2>
            {
              [
                "The 3D Clinostat Principle",
                "Parallel Plate Flow Chamber",
                "A Research-Driven Solution.",
                "Advanced Embryo Monitoring System",
              ][j]
            }
          </h2>
          <p>
            {
              [
                d[3],
                "The parallel plate flow chamber lets researchers vary fluid shear stress across a single layer of cells and study how endothelial cells respond to flow.",
                d[7],
                "The monitoring system streams four measurements simultaneously so researchers can follow changes in heartbeat, oxygen, hydrogen sulphide and eggshell temperature.",
              ][j]
            }
          </p>
          {(f || a) && (
            <a href={f ? "#technical" : "#applications"} className="btn white">
              {f ? "View Technical Details" : "View System Details"}{" "}
              <ArrowRight />
            </a>
          )}
        </div>
      </section>
      {(g || b) && (
        <section className="wrap device-benefits">
          <small>
            {g ? "Benefits of microgravity research" : "Research focus areas"}
          </small>
          <Row
            items={
              g
                ? labels[0]
                : [
                    "Understanding Storage Lesions",
                    "Maintaining Blood Quality",
                    "Exploring Physical Forces",
                    "Extending Shelf Life",
                  ]
            }
            icons={
              g
                ? [Users, FlaskConical, RefreshCw, Network, Layers, Leaf]
                : [Droplet, FlaskConical, Settings, Layers]
            }
          />
        </section>
      )}
      {f && (
        <section className="wrap">
          <small>Understanding the science</small>
          <h2>How Fluid Shear Stress Influences Life.</h2>
          <div className="device-pair shear">
            <Art i={i} r={[53, 713, 470, 151]} />
            <dl>
              {[
                [
                  "Fluid Shear Stress",
                  "The tangential force of fluid moving over a cell surface.",
                ],
                [
                  "Vascular Remodeling",
                  "Changes in vessel structure in response to flow.",
                ],
                [
                  "Disease Relevance",
                  "Researchers study links with atherosclerosis and aneurysms.",
                ],
              ].map(([k, v], n) => {
                const Icon = [Waves, Network, HeartPulse][n];
                return (
                  <div key={k}>
                    <Icon />
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </section>
      )}
      <section className="wrap" id="applications">
        <small>
          {
            [
              "Key applications",
              "Research applications",
              "Key research areas",
              "Key monitoring parameters",
            ][j]
          }
        </small>
        <h2>
          {
            [
              "A Versatile Tool for Life Sciences Research.",
              "Enabling Advanced Vascular & Cellular Research.",
              "A Multi-Dimensional Research Approach.",
              "Multi-Parameter Monitoring for Deeper Insights.",
            ][j]
          }
        </h2>
        <Cards i={i} />
      </section>
      {(g || f) && <Specs i={i} />}
      {a && (
        <section className="wrap device-pair avian-app">
          <div>
            <small>Research applications</small>
            <h2>Enabling Advanced Avian &amp; Developmental Research.</h2>
          </div>
          <Row
            items={[
              "Poultry Research",
              "Embryology Studies",
              "Growth & Development",
              "Hatching Quality",
              "Livestock Research",
            ]}
            icons={[Bird, Dna, ChartColumn, ShieldCheck, Leaf]}
          />
        </section>
      )}
      {(a || b) && (
        <section
          className={a ? "device-pair hatch" : "wrap device-pair potential"}
        >
          {a && <Art i={i} r={[1, 1042, 542, 207]} />}
          <div>
            <small>{a ? "Research impact" : "Potential impact"}</small>
            <h2>
              {a
                ? "From Embryo Monitoring to Real-World Applications."
                : "Advancing Transfusion Safety and Effectiveness."}
            </h2>
            {a && <Goals avian />}
          </div>
          {b && <Goals />}
        </section>
      )}
      <section className={"device-cta " + (b ? "device-pair" : "")}>
        <Art
          i={i}
          r={
            (
              [
                [433, 1248, 385, 108],
                [428, 1293, 377, 72],
                [0, 1122, 542, 199],
                [369, 1259, 459, 91],
              ] as Rect[]
            )[j]
          }
        />
        <div>
          <small>{g ? "Advance your research" : "Collaborate with DCL"}</small>
          <h2>
            {
              [
                "Simulate Microgravity. Explore New Possibilities.",
                "Advance Your Vascular Research with DCL Fluidics.",
                "Partner With Us in Blood Storage Research.",
                "Advance Avian Research with DCL Avian.",
              ][j]
            }
          </h2>
          {b && (
            <p>
              Connect with our team to discuss academic, clinical or industry
              collaboration on red blood cell preservation.
            </p>
          )}
        </div>
        <Link
          className="btn white"
          href={"/contact?type=collaboration&topic=" + p[0] + "#form"}
        >
          Get in Touch <ArrowRight />
        </Link>
      </section>
    </div>
  );
}
function Goals({ avian = false }) {
  return (
    <ul>
      {(avian
        ? [
            "Study changes during embryonic development",
            "Relate growth to environmental conditions",
            "Explore poultry research and hatching quality",
            "Investigate blood vessel formation",
          ]
        : [
            "Understand changes in stored red blood cells",
            "Explore ways to reduce storage lesions",
            "Study approaches to maintaining cell quality",
          ]
      ).map((s) => (
        <li key={s}>
          <Check />
          {s}
        </li>
      ))}
    </ul>
  );
}
