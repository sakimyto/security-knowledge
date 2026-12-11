import { createHash } from "node:crypto";
import { isDeepStrictEqual } from "node:util";

async function observe() {
  const { validateSchema } = await import("../../scripts/schema.mjs");
  const schema = { type: 'integer', minimum: 0, maximum: 5 };
  return [-1, 0, 5, 6].map(value => validateSchema(value, schema).length === 0);
}

const rule = "catalog.reject-out-of-range";
const expected = [false, true, true, false];
const run = [process.env.GITHUB_SHA, process.env.GITHUB_RUN_ID, process.env.GITHUB_RUN_ATTEMPT].filter(Boolean).join("/") || "local";
const record = { rule, run, expected, replay: "node .github/audit/catalog-reject-out-of-range.mjs" };
try {
  const actual = await observe();
  const evidence = JSON.stringify(actual);
  const status = isDeepStrictEqual(actual, expected) ? "met" : "finding";
  const sha256 = createHash("sha256").update(evidence).digest("hex");
  console.log(JSON.stringify({ ...record, actual, status, sha256 }));
  process.exitCode = status === "met" ? 0 : 1;
} catch (error) {
  console.log(JSON.stringify({ ...record, status: "unverified", reason: error.name }));
  process.exitCode = 2;
}
