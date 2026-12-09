import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { resolve } from "node:path";

const git = (...args) => execFileSync("git", args, {
  encoding: "utf8",
  maxBuffer: 16 * 1024 * 1024,
});
const root = git("rev-parse", "--show-toplevel").trim();
const list = (...args) => new Set(git("-C", root, "ls-files", "-z", ...args)
  .split("\0").filter(Boolean));
const tracked = list();
const ignored = list("--others", "--ignored", "--exclude-standard");
const trackedIgnored = list("--cached", "--ignored", "--exclude-standard");
const files = new Set();

function scan(folder = "") {
  for (const entry of readdirSync(resolve(root, folder), { withFileTypes: true })) {
    if (!folder && entry.name.toLowerCase() === ".git") continue;
    const name = folder ? folder + "/" + entry.name : entry.name;
    if (entry.isDirectory()) scan(name);
    else files.add(name); // Count links without following them outside the checkout.
  }
}
scan();

const unknown = [...files].filter((file) => !tracked.has(file) && !ignored.has(file));
const missing = [...tracked].filter((file) => !files.has(file));
const groups = new Map();
for (const file of files) {
  const bucket = tracked.has(file) ? "tracked" : ignored.has(file) ? "ignored" : "unclassified";
  const group = file.includes("/") ? file.split("/")[0] + "/" : "(root)";
  const counts = groups.get(group) ?? { tracked: 0, ignored: 0, unclassified: 0 };
  counts[bucket]++;
  groups.set(group, counts);
}
console.table(Object.fromEntries([...groups.entries()].sort()));
console.log(files.size + " files accounted for: " + (tracked.size - missing.length) + " tracked, "
  + (files.size - (tracked.size - missing.length) - unknown.length) + " ignored, " + unknown.length + " unclassified.");
for (const [label, items] of [["Unclassified", unknown], ["Missing tracked", missing], ["Tracked but ignored", [...trackedIgnored]]]) {
  for (const item of items) console.error(label + ": " + item);
}
if (unknown.length || missing.length || trackedIgnored.size) process.exitCode = 1;
