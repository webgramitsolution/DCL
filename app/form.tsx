"use client";
import { useEffect, useState } from "react";
import { pages, platforms } from "./data";
import { useSearchParams } from "next/navigation";
export default function Form() {
  const params = useSearchParams(),
    [type, set] = useState("inquiry"),
    [state, status] = useState("");
  useEffect(() => {
    set(params.get("type") === "collaboration" ? "collaboration" : "inquiry");
    status("");
  }, [params]);
  return (
    <section className="wrap pad split" id="form">
      <div>
        <small>Contact DCL</small>
        <h2>
          {type === "inquiry" ? "Send us a message" : "Collaborate with DCL"}
        </h2>
        <p>
          {type === "inquiry"
            ? "Tell us which technology you’re interested in and what you’d like to know."
            : "Describe your research question, institution and the kind of collaboration you have in mind."}
        </p>
      </div>
      {state === "ok" ? (
        <div role="status">
          <h3>Thank you. Your message has been saved.</h3>
          <button className="btn" onClick={() => status("")}>
            Send another message
          </button>
        </div>
      ) : (
        <form
          className="grid sm:grid-cols-2 gap-4"
          onSubmit={async (e) => {
            e.preventDefault();
            if (state === "busy") return;
            status("busy");
            try {
              const r = await fetch("/api/inquiry", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(
                  Object.fromEntries(new FormData(e.currentTarget)),
                ),
              });
              status(
                r.ok
                  ? "ok"
                  : r.status === 429
                    ? "Please wait before sending another request."
                    : r.status === 400
                      ? "Check your details and enter a valid email."
                      : "Unable to save. Please try again.",
              );
            } catch {
              status("Connection failed. Please try again.");
            }
          }}
        >
          <label>
            Request type
            <select
              name="type"
              value={type}
              onChange={(e) => set(e.target.value)}
            >
              <option value="inquiry">General inquiry</option>
              <option value="collaboration">Research collaboration</option>
            </select>
          </label>
          <label>
            Technology
            <select name="topic" defaultValue={params.get("topic") || ""}>
              <option value="">General</option>
              {platforms.map((n) => (
                <option key={n} value={pages[n][0]}>
                  {pages[n][1]}
                </option>
              ))}
            </select>
          </label>
          <label>
            Full name
            <input required name="name" autoComplete="name" maxLength={100} />
          </label>
          <label>
            Email address
            <input
              required
              type="email"
              name="email"
              autoComplete="email"
              maxLength={254}
            />
          </label>
          <label className="sm:col-span-2">
            Organisation (optional)
            <input name="org" autoComplete="organization" maxLength={150} />
          </label>
          <label className="sm:col-span-2">
            Message
            <textarea
              required
              name="message"
              rows={5}
              minLength={10}
              maxLength={3000}
            />
          </label>
          <input hidden name="website" tabIndex={-1} autoComplete="off" />
          <label className="sm:col-span-2">
            <input type="checkbox" required name="consent" /> I agree that DCL
            may store my details and contact me about this request. Please
            exclude patient or confidential data.
          </label>
          <button disabled={state === "busy"} className="btn">
            {state === "busy" ? "Saving…" : "Send message →"}
          </button>
          <span role="alert">{state !== "busy" && state}</span>
        </form>
      )}
    </section>
  );
}
