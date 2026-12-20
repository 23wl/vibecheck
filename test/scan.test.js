import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execSync } from "node:child_process";
import { runScan } from "../src/commands/scan.js";

function git(cmd, cwd) { execSync("git " + cmd, { cwd, stdio: "ignore" }); }

function mkRepo() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "vc-"));
  git("init", dir);
  git('config user.email "t@t.com"', dir);
  git('config user.name "t"', dir);
  fs.writeFileSync(path.join(dir, "index.js"), "const a = 1;\n");
  git("add -A", dir);
  git('commit -m init', dir);
  return dir;
}

test("runScan reports no changes in clean repo", () => {
  const dir = mkRepo();
  const r = runScan({ cwd: dir });
  process.exitCode = 0;
  assert.equal(r.ok, true);
});

test("runScan detects a secret in changed file", () => {
  const dir = mkRepo();
  fs.writeFileSync(path.join(dir, "index.js"), 'const key = "AKIAIOSFODNN7EXAMPLE";\n');
  const r = runScan({ cwd: dir });
  process.exitCode = 0;
  assert.equal(r.ok, false);
  assert.ok(r.issues.some((i) => /secret/i.test(i.title)));
});
