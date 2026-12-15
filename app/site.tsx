import { Research, TechIndex } from "./science";
import { fieldUrl } from "./fields";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import {
  ArrowRight,
  Users,
  Cpu,
  Ribbon,
  FlaskConical,
  Settings,
  Layers,
  Leaf,
  Target,
  Eye,
  Dna,
  Orbit,
  Pill,
  HeartPulse,
  Network,
  Egg,
} from "lucide-react";
import { Hero } from "./ui";
import Form from "./form";
import Device from "./device";
import { platforms, pages, url, topics, details } from "./data";
import team from "./team.json";
function Intro({
  tag,
  title,
  body,
  link,
}: {
  tag: string;
  title: string;
  body: string;
  link?: number;
}) {
  return (
    <section className="wrap split pad">
      <div>
        <small>{tag}</small>
        <h2>{title}</h2>
      </div>
      <div>
        <p>{body}</p>
        {link && (
          <Link className="more" href={url(link)}>
            Learn more about DCL →
          </Link>
        )}
      </div>
    </section>
  );
}
function Values() {
  return (
    <div className="pale">
      <div className="wrap grid grid-cols-2 lg:grid-cols-4 values">
        {[
          "Original research",
          "Bioengineering technologies",
          "From discovery to application",
          "Sustainable biotechnology",
        ].map((v, j) => {
          const Icon = [FlaskConical, Settings, Layers, Leaf][j];
          return (
            <div key={v}>
              <Icon />
              {v}
            </div>
          );
        })}
      </div>
    </div>
  );
}
function Purpose({ about = false }: { about?: boolean }) {
  return (
    <section
      className={
        "purpose wrap pad grid gap-8 " +
        (about ? "about-purpose pale" : "md:grid-cols-3")
      }
    >
      {!about && (
        <div>
          <small>Our purpose</small>
          <h2>
            A Clear Vision.
            <br />A Focused Mission.
          </h2>
        </div>
      )}
      <div>
        <Eye />
        <h3>Our Vision</h3>Transformation of original research into sustainable
        actions.
      </div>
      <div>
        <Target />
        <h3>Our Mission</h3>
        <ul>
          <li>Studying life under physical forces. </li>
          <li>Using physical forces as biotechnological devices. </li>
          <li>
            Development and commercialization of biodevices based on original
            research outputs.
          </li>
        </ul>
      </div>
    </section>
  );
}
function Cards() {
  return (
    <div className="platforms wrap grid gap-4 pb-12 sm:grid-cols-2 xl:grid-cols-4">
      {platforms.map((j) => (
        <Link href={url(j)} className="card" key={j}>
          <Image src={"/" + j + ".webp"} alt="" fill unoptimized />
          <div>
            <h3>
              DCL <span>{pages[j][1].slice(4)}</span>
            </h3>
            <p>
              {
                [
                  "Simulating microgravity with a 3D clinostat.",
                  "Exploring life through the science of flow.",
                  "Studying red blood cell preservation.",
                  "Monitoring avian embryo development.",
                ][j - 4]
              }
            </p>
          </div>
          <ArrowRight />
        </Link>
      ))}
    </div>
  );
}
function About() {
  const areas = [
    [
      "Life Sciences Research",
      "Exploring how physical forces affect living systems.",
      8,
    ],
    [
      "Biodevice Development",
      "Designing and manufacturing devices for research.",
      9,
    ],
    [
      "Applied Biotechnology",
      "Applying research on flow and gravity to cell studies.",
      2,
    ],
    [
      "Sustainable Solutions",
      "Exploring physical approaches to blood preservation.",
      6,
    ],
  ] as const;
  return (
    <>
      <Intro
        tag="Our philosophy"
        title="What DCL Thinks and Practices"
        body="DCL explores how physical forces can serve as bioengineering tools. As a research-based biotechnology start-up, we study how changes in physical conditions affect living systems without directly altering their chemical or biochemical processes."
      />
      <section className="pale">
        <div className="wrap approach">
          <Image
            src="/earth.webp"
            alt="Earth from orbit"
            width={800}
            height={340}
            unoptimized
          />
          <div>
            <small>Our approach</small>
            <h2>The Science of Gravity, Flow and Life</h2>
            <p>
              Gravity shapes life on Earth. With every heartbeat, blood flows
              through vessels and exerts a force on the cells that line them. At
              DCL, we design biodevices to study how cells respond to changes in
              gravity and flow.
            </p>
          </div>
        </div>
      </section>
      <Purpose about />
      <section className="wrap core">
        <small>Our core focus areas</small>
        <h2>From Fundamental Research to Real-World Solutions</h2>
        <div className="field-grid">
          {areas.map(([title, body, n], i) => {
            const Icon = [FlaskConical, Cpu, Layers, Leaf][i];
            return (
              <article key={title}>
                <Image
                  src={"/" + n + ".webp"}
                  alt=""
                  width={460}
                  height={200}
                  unoptimized
                />
                <div className="field-text">
                  <Icon />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="s-feature">
        <div className="study-photo about-lab" />
        <div className="wrap">
          <div>
            <small>Research-driven. Application-focused.</small>
            <h2>A Platform for Biotechnology Innovation</h2>
            <p>
              Our team turns research questions into laboratory tools, from a
              tabletop clinostat for simulated microgravity to a flow chamber
              for studying cells.
            </p>
          </div>
        </div>
      </section>
      <section className="wrap meet pale">
        <Users size={42} />
        <div>
          <h3>Meet the Minds Behind DCL</h3>
          <p>Get to know the scientists and researchers behind our work.</p>
        </div>
        <Link className="btn" href={url(8)}>
          Meet Our Team <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}
function Band({
  title,
  img,
  body,
  to,
  label,
}: {
  title: string;
  img: string | number;
  body: string;
  to: string;
  label: string;
}) {
  return (
    <section className="band">
      <Image src={"/" + img + ".webp"} alt="" fill unoptimized />
      <div className="wrap">
        <div>
          <small className="mobile-research">Research &amp; Innovations</small>
          <h2>{title}</h2>
          <p>{body}</p>
          <Link className="btn white" href={to}>
            {label} →
          </Link>
        </div>
      </div>
    </section>
  );
}
function Subjects() {
  return (
    <section className="subjects pale">
      <div className="wrap pad">
        <small>Research applications</small>
        <h2>Broad Impact Across Life Sciences.</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-3 mt-6">
          {topics.map((s, j) => {
            const Icon = [
              Ribbon,
              Network,
              Layers,
              Pill,
              Orbit,
              HeartPulse,
              Dna,
              Egg,
            ][j];
            return (
              <Link className="tile" key={s} href={fieldUrl(j + 1)}>
                <Icon />
                {s}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export default function Site({ i }: { i: number }) {
  const d = details[i - 4];
  return (
    <main
      id="main"
      className={
        [
          "landing overview",
          "inner overview about-page",
          "inner overview research-page",
          "inner overview tech-page",
        ][i] || "inner"
      }
    >
      {d ? <Device i={i}/> : <Hero i={i} />}
      {i === 1 && <About />}
      {i === 0 && (
        <>
          <Intro
            tag="What DCL thinks and practices"
            title="Understanding the Forces That Shape Life."
            body="Gravity and flow shape life. DCL studies how these forces affect living systems and uses them to develop non-chemical approaches to biotechnology."
            link={1}
          />
          <Values />
          <Intro
            tag="Our technologies"
            title="Innovative Platforms for Next‑Generation Biotechnology."
            body="DCL develops bioengineering technologies based on original research in microgravity, fluid dynamics, blood preservation and avian embryology."
          />
          <Cards />

          <Band
            img="lab"
            title="Exploring the Frontiers of Life Science."
            body="How do cells come together in reduced gravity? How do cells lining a blood vessel respond to flow? These questions guide our research."
            to="/research"
            label="Explore our research"
          />
          <Purpose />
          <Subjects />
        </>
      )}
      {i === 2 && <Research />}
      {i === 3 && <TechIndex />}
      {i === 8 && (
        <section className="wrap pad grid gap-5">
          {team.map(({ name, role, bio }, j) => (
            <article className="person" key={name}>
              <figure>
                <Image
                  src={"/p" + j + ".webp"}
                  width={198}
                  height={[218, 160, 142, 235][j]}
                  unoptimized
                  alt=""
                />
                <figcaption>Concept portrait</figcaption>
              </figure>
              <div>
                <h2>{name}</h2>
                <span>{role}</span>
              </div>
              <div>
                {bio.map((b) => (
                  <p key={b}>{b}</p>
                ))}
              </div>
            </article>
          ))}
        </section>
      )}
      {i === 9 && (
        <Suspense>
          <Form />
        </Suspense>
      )}
    </main>
  );
}
