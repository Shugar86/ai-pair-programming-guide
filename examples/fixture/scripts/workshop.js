import { copyFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const version = process.argv[2];
if (!new Set(["before", "after"]).has(version)) {
  console.error("Choose workshop version: before or after");
  process.exit(1);
}

const scriptsDirectory = path.dirname(fileURLToPath(import.meta.url));
const fixtureDirectory = path.resolve(scriptsDirectory, "..");
const source = path.join(fixtureDirectory, version, "create-order.js");
const destination = path.join(fixtureDirectory, "work", "create-order.js");

await copyFile(source, destination);
console.log(
  version === "before"
    ? "Bug restored in work/create-order.js. Red tests are expected."
    : "Solution restored in work/create-order.js. Tests should be green.",
);
