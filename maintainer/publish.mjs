// Turn an entry into results/<model>/<instance>/<entry>.json, the file qmbl.org reads.
//
//   node maintainer/publish.mjs <entry folder> <entry.json from op_verify.py combine> [pull request URL] [--licence <SPDX id>]
//
// The result carries what the page shows (system, team, AI label, re-measured energy, compute,
// links) so the site needs no YAML. The page recomputes the gap against the live target on every
// build; gap_at_measurement and new_record_at_measurement record what held on the day.
// The listed energy is the entrant's own (metadata.yaml), as on every QMBL row (QMBL RULES.md 8.3;
// 2026-12-11). QMBL's combined re-measurement admits it and is kept as `remeasured`: the entry is
// flagged when the submitted energy lies more than AGREE_SIGMAS combined error bars below it. A
// submitted energy above QMBL's only costs the entrant, so it is not flagged.
// Every entry is listed (2026-10-12). One that did not verify carries the problems from
// entry.json as its flags: it takes no record mark and does not count in its system's score.
//
// QMBL keeps a copy of every checkpoint, so the entry stays checkable if the download disappears
// (QMBL RULES.md section 8.3; 2026-12-10): the file is downloaded, checked against
// checkpoint_sha256 and uploaded as an asset of release v1 of quantum-many-body-leaderboard/checkpoints
// (gh, logged in with write access there). It is copied only under a licence: state.licence, or for
// an entry from before that field (2026-12-11) --licence, read from the code's repository.
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { parseYaml } from "../scripts/validate.mjs";

const AGREE_SIGMAS = 2.5;
const RECORD_SIGMAS = 2;
const CHECKPOINTS = { repo: "quantum-many-body-leaderboard/checkpoints", tag: "v1" };
const argv = process.argv.slice(2);
const li = argv.indexOf("--licence");
const licenceArg = li < 0 ? null : argv.splice(li, 2)[1];
const [dir, combined, pr] = argv;
if (!dir || !combined) {
  console.error("usage: node maintainer/publish.mjs <entry folder> <entry.json> [pull request URL] [--licence <SPDX id>]");
  process.exit(2);
}
const rel = path.relative("submissions", path.resolve(dir)).split(path.sep);
if (rel.length !== 3 || rel[0].startsWith("..")) {
  console.error(`${dir}: not an entry folder submissions/<model>/<instance>/<entry>`);
  process.exit(2);
}
const meta = parseYaml(fs.readFileSync(path.join(dir, "metadata.yaml"), "utf8"));
const v = JSON.parse(fs.readFileSync(combined, "utf8"));
const id = `${rel[0]}/${rel[1]}`;
if (v.instance_id !== id || meta.instance !== id) {
  console.error(`instance mismatch: folder ${id}, metadata ${meta.instance}, measurement ${v.instance_id}`);
  process.exit(2);
}
const licence = meta.state.licence ?? licenceArg;
let copy = null;
if (meta.state.checkpoint_url != null) {
  if (licence == null) {
    console.error(`${dir}: no state.licence; read the licence in the code's repository and pass --licence <SPDX id>`);
    process.exit(2);
  }
  const res = await fetch(meta.state.checkpoint_url);
  if (!res.ok) { console.error(`checkpoint download: HTTP ${res.status} for ${meta.state.checkpoint_url}`); process.exit(1); }
  const bytes = Buffer.from(await res.arrayBuffer());
  const sha = crypto.createHash("sha256").update(bytes).digest("hex");
  if (sha !== meta.state.checkpoint_sha256.toLowerCase()) {
    console.error(`checkpoint SHA-256 ${sha}, metadata.yaml says ${meta.state.checkpoint_sha256}`);
    process.exit(1);
  }
  const ext = path.extname(new URL(meta.state.checkpoint_url).pathname);
  const name = `${rel.join("_")}${ext}`;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "op-publish-"));
  fs.writeFileSync(path.join(tmp, name), bytes);
  const have = execFileSync("gh", ["release", "view", CHECKPOINTS.tag, "--repo", CHECKPOINTS.repo, "--json", "assets", "--jq", ".assets[].name"], { encoding: "utf8" }).split("\n");
  if (!have.includes(name)) execFileSync("gh", ["release", "upload", CHECKPOINTS.tag, path.join(tmp, name), "--repo", CHECKPOINTS.repo], { stdio: "inherit" });
  fs.rmSync(tmp, { recursive: true, force: true });
  copy = `https://github.com/${CHECKPOINTS.repo}/releases/download/${CHECKPOINTS.tag}/${name}`;
  const back = await fetch(copy);
  const backSha = back.ok ? crypto.createHash("sha256").update(Buffer.from(await back.arrayBuffer())).digest("hex") : null;
  if (backSha !== sha) { console.error(`the copy at ${copy} does not match (HTTP ${back.status}, SHA-256 ${backSha})`); process.exit(1); }
}
const E = meta.energy_per_site, S = meta.sigma_per_site ?? null, t = v.target;
const agreement = Math.abs(E - v.energy_per_site) / Math.hypot(S ?? 0, v.sigma_per_site ?? 0);
const flags = v.verified ? [] : [...(v.problems ?? ["did not verify"])];
if (E < v.energy_per_site && !(agreement <= AGREE_SIGMAS))
  flags.push(`the submitted energy ${E} lies ${agreement.toFixed(2)} combined error bars below QMBL's re-measurement ${v.energy_per_site} (at most ${AGREE_SIGMAS})`);
const gap = t ? (E - t.energy_per_site) / Math.abs(t.energy_per_site) : null;
const record = !flags.length && (t ? t.energy_per_site - E > RECORD_SIGMAS * Math.hypot(S ?? 0, t.sigma_per_site ?? 0) : v.new_record);
const result = {
  entry: `submissions/${rel.join("/")}`,
  instance_id: id,
  system: meta.system,
  team: meta.team,
  ai_involvement: meta.ai_involvement,
  ai_model: meta.ai_model ?? null,
  harness: meta.harness ?? null,
  energy_per_site: E,
  sigma_per_site: S,
  remeasured: { energy_per_site: v.energy_per_site, sigma_per_site: v.sigma_per_site, agreement_sigmas: +agreement.toFixed(3) },
  measured: new Date().toISOString().slice(0, 10),
  verifier: v.verifier,
  target_at_measurement: t,
  gap_at_measurement: gap,
  new_record_at_measurement: record,
  verified: Boolean(v.verified) && !flags.length,
  flags,
  measurements: v.measurements,
  compute: meta.compute,
  licence,
  links: { code: meta.state.code_url, checkpoint: meta.state.checkpoint_url, checkpoint_copy: copy, paper: meta.paper ?? null, pr: pr ?? null },
};
const out = path.join("results", rel[0], rel[1], `${rel[2]}.json`);
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(result, null, 1) + "\n");
console.log(`${out}: ${meta.system} on ${id}, E/site ${E} +- ${S} (QMBL ${v.energy_per_site} +- ${v.sigma_per_site}, ${agreement.toFixed(2)} sigma)` +
  (gap == null ? "" : `, gap ${(100 * gap).toFixed(4)} %`) + (record ? ", NEW RECORD" : "") +
  (flags.length ? `, FLAGGED:\n- ${flags.join("\n- ")}` : ""));
