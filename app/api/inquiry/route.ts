import {homedir} from "node:os";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { pages, platforms } from "../../data";
const buckets = new Map<string, number[]>();
export async function POST(req: Request) {
  const fail = (status: number) => new Response(null, { status });
  if (!req.headers.get("content-type")?.startsWith("application/json"))
    return fail(415);
  if (
    req.headers.get("origin") !==
    (process.env.SITE_URL || "https://dcl.webgramitsolution.com")
  )
    return fail(403);
  const now = Date.now(),
    ip = req.headers.get("x-real-ip") || "local";
  for (const [key, times] of buckets)
    if (times.at(-1)! < now - 60000) buckets.delete(key);
  const times = (buckets.get(ip) || []).filter((t) => t > now - 60000);
  if (times.length >= 6) return fail(429);
  buckets.set(ip, [...times, now]);
  if (!req.body) return fail(400);
  const reader = req.body.getReader();
  let bytes = 0,
    parts = [];
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if ((bytes += value.length) > 16384) return fail(413);
      parts.push(value);
    }
    const raw = JSON.parse(Buffer.concat(parts).toString());
    const [name, email, org, message, type, topic] = [
      "name",
      "email",
      "org",
      "message",
      "type",
      "topic",
    ].map((k) => (typeof raw[k] === "string" ? raw[k].trim() : ""));
    if (
      !name ||
      name.length > 100 ||
      email.length > 254 ||
      !/^\S+@[^@\s]+\.[^@\s]+$/.test(email) ||
      email.split("@").length !== 2 ||
      org.length > 150 ||
      message.length < 10 ||
      message.length > 3000 ||
      !["inquiry", "collaboration"].includes(type) ||
      !["", ...platforms.map((i) => pages[i][0])].includes(topic) ||
      raw.website ||
      raw.consent !== "on"
    )
      return fail(400);
    const dir = process.env.INQUIRY_DIR || join(homedir(), ".dcl-private-inquiries");
    try {
      await mkdir(dir, { recursive: true, mode: 0o700 });
      await writeFile(
        join(dir, now + "-" + randomUUID() + ".json"),
        JSON.stringify(
          {
            received: new Date(now),
            name,
            email,
            org,
            message,
            type,
            topic,
            consent: true,
          },
          null,
          2,
        ),
        { flag: "wx", mode: 0o600 },
      );
    } catch {
      console.error("Inquiry storage unavailable");
      return fail(503);
    }
    return Response.json({ saved: true }, { status: 201 });
  } catch {
    return fail(400);
  }
}
