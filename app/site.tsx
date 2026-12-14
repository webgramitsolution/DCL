import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import {
  ArrowRight,
  FlaskConical,
  Settings,
  Layers,
  Leaf,
  Target,
  Eye,
  Dna,
  Microscope,
  Orbit,
  Pill,
  HeartPulse,
  Atom,
  Network,
  Egg,
} from "lucide-react";
import { Hero } from "./ui";
import Form from "./form";
import Model from "./model";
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
function Purpose() {
  return (
    <section className="purpose wrap pad grid gap-8 md:grid-cols-3">
      <div>
        <small>Our purpose</small>
        <h2>
          A clear vision.
          <br />A focused mission.
        </h2>
      </div>
      <div>
        <Eye />
        <h3>Our vision</h3>Transformation of original research into sustainable
        actions.
      </div>
      <div>
        <Target />
        <h3>Our mission</h3>
        <ul>
          <li>Study life under physical forces. </li>
          <li>Use physical forces as tools in biotechnology. </li>
          <li>
            Develop and commercialise biodevices based on our original research.
          </li>
        </ul>
      </div>
    </section>
  );
}
function Cards({ rows = false }: { rows?: boolean }) {
  return (
    <div
      className={
        "platforms wrap grid gap-4 pb-12 " +
        (rows ? "rows" : "sm:grid-cols-2 xl:grid-cols-4")
      }
    >
      {platforms.map((j) => (
        <Link href={url(j)} className="card" key={j}>
          <Image src={"/" + j + ".webp"} alt="" fill unoptimized />
          <div>
            {rows && <small>0{j - 3} / Technology</small>}
            <h3>{pages[j][1]}</h3>
            <p>
              {rows
                ? pages[j][3]
                : [
                    "Simulated microgravity",
                    "The science of flow",
                    "Red blood cell preservation",
                    "Embryo monitoring",
                  ][j - 4]}
            </p>
          </div>
          <ArrowRight />
        </Link>
      ))}
    </div>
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
        <h2>Across life sciences</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-3 mt-6">
          {topics.map((s, j) => {
            const Icon = [
              Dna,
              Network,
              Layers,
              Pill,
              Orbit,
              HeartPulse,
              Atom,
              Egg,
            ][j];
            return (
              <Link
                className="tile"
                key={s}
                href={j === 7 ? "/avian" : "/gravisolutions#applications"}
              >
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
    <main id="main" className={i === 0 ? "landing" : "inner"}>
      <Hero i={i} />
      {(i === 0 || i === 1) && (
        <>
          <Intro
            tag="What DCL thinks and practices"
            title="Understanding the Forces That Shape Life."
            body="Gravity shapes life on Earth. Each heartbeat drives blood through our vessels. At DCL, we study how gravity and flow affect living systems and use these physical forces to design biodevices."
            link={!i ? 1 : undefined}
          />
          {i === 1 && (
            <Band
              img="earth"
              title="The science of gravity, flow and life"
              body="DCL explores how changes in physical conditions affect living cells. Our approach uses forces such as gravity and fluid shear stress without directly altering the chemical or biochemical processes of life."
              to="/research"
              label="Explore research"
            />
          )}
          <Values />
        </>
      )}
      {i === 1 && (
        <>
          <Purpose />
          <Band
            img="lab"
            title="From research to biodevices"
            body="Our team plans, researches and manufactures biodevices. For example, DCL Gravisolutions brings space biology research into an Earth-based laboratory with a tabletop clinostat. DCL Fluidics gives researchers a way to vary flow across a layer of cells."
            to="/team"
            label="Meet our team"
          />
        </>
      )}
      {(i === 0 || i === 3) && (
        <>
          <Intro
            tag={i ? "Our approach" : "Our technologies"}
            title={
              i
                ? "From Physical Forces to Biotechnology Solutions."
                : "Innovative Platforms for Next-Generation Biotechnology."
            }
            body={i === 3 ? "DCL builds devices that change the physical conditions around a sample or record how those conditions change over time. The clinostat changes a sample’s orientation. The flow chamber varies the shear stress on cells. Our avian equipment records four signals together, while our blood storage research examines how red blood cells change during preservation." : "Our work spans simulated microgravity, fluid shear stress, red blood cell storage and avian embryo monitoring."}
          />
          <Cards rows={i === 3} />
          {i === 3 && <Values />}
          <Band
            img="lab"
            title="Exploring the Frontiers of Life Science."
            body={i === 3 ? "A single layer of cells, a three-dimensional tissue specimen and a developing embryo each call for a different way to study physical forces. Explore the research questions behind DCL’s devices." : "How do cells come together in reduced gravity? How do cells lining a blood vessel respond to flow? These questions guide our research."}
            to="/research"
            label="Explore our research"
          />
        </>
      )}
      {i === 0 && (
        <>
          <Purpose />
          <Subjects />
        </>
      )}
      {i === 2 && (
        <>
          <div className="pale">
            <div className="research-links wrap flex gap-5 overflow-auto py-5 whitespace-nowrap font-bold">
              {platforms.map((j) => (
                <Link key={j} href={url(j)}>
                  {pages[j][1]}
                </Link>
              ))}
            </div>
          </div>
          <Intro
            tag="Our research philosophy"
            title="Studying Life Under Physical Forces."
            body="DCL studies how physical forces influence cells and tissues. Our 3D clinostat changes a sample’s orientation relative to gravity, while our parallel plate flow chamber lets researchers vary the shear stress on a layer of cells."
          />
          <Band
            img="earth"
            title="Microgravity research"
            body="Researchers study how cells associate in three dimensions and how nutrients reach cells in culture. Other areas of interest include recombinant protein production. It also gives researchers a way to study fluid physics, combustion and the behaviour of materials."
            to="/gravisolutions"
            label="Explore Gravisolutions"
          />
          <Subjects />
          <Cards />
        </>
      )}
      {d && (
        <>
          <Intro tag="About the research" title={d[0]} body={d[1]} />
          <section id="model" className="pale">
            <div className="wrap split pad">
              <Model i={i} />
              <div>
                <small>How it works</small>
                <h2>{d[2]}</h2>
                <p>{d[3]}</p>
              </div>
            </div>
          </section>
          <section className="wrap pad" id="applications">
            <small>Research focus</small>
            <h2>{d[4]}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              {d[5].map((s, j) => {
                const Icon = [Microscope, Dna, HeartPulse, Atom][j % 4];
                return (
                  <div className="tile" key={s}>
                    <Icon />
                    {s}
                  </div>
                );
              })}
            </div>
          </section>
          <Band
            img={i === 4 ? "lab" : i}
            title={d[6]}
            body={d[7]}
            to="/technologies"
            label="All technologies"
          />
        </>
      )}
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
      <section className="cta">
        <div className="wrap flex flex-wrap items-center justify-between gap-5">
          <h2>
            {i === 9
              ? "Collaborate with DCL"
              : "Let’s advance biotechnology together."}
          </h2>
          <Link className="btn white" href="/contact?type=collaboration#form">
            Discuss a collaboration →
          </Link>
        </div>
      </section>
    </main>
  );
}
