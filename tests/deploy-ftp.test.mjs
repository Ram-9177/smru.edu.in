import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { connect } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

// The script is run for real, with curl, against an FTP server on this machine standing in for the hosting account.
// That server is Python's pyftpdlib; where it is not installed these tests are skipped (the workflow test still runs).
const script = fileURLToPath(new URL("../scripts/deploy-ftp.sh", import.meta.url));
const workflow = readFileSync(new URL("../.github/workflows/seo-hardening-ci.yml", import.meta.url), "utf8");
const hasServer = spawnSync("python3", ["-c", "import pyftpdlib"]).status === 0;

const up = (port) =>
  new Promise((resolve, reject) => {
    let tries = 0;
    const attempt = () => {
      const s = connect(port, "127.0.0.1");
      s.once("connect", () => { s.destroy(); resolve(); });
      s.once("error", () => (++tries > 80 ? reject(new Error("the test FTP server did not start")) : setTimeout(attempt, 100)));
    };
    attempt();
  });

async function site(t) {
  const root = mkdtempSync(path.join(tmpdir(), "smru-ftp-"));
  const port = 20000 + Math.floor(Math.random() * 20000);
  const put = (file, text) => {
    const target = path.join(root, file);
    mkdirSync(path.dirname(target), { recursive: true });
    writeFileSync(target, text);
  };
  put("out/index.html", "new home");
  put("out/admissions/index.html", "new admissions");
  put("out/courses/b tech (cse)/index.html", "a page with spaces and brackets");
  put("out/_next/static/chunks/new.js", "new chunk");
  put("out/.htaccess", "new rules");
  put("server/index.html", "old home");
  put("server/.htaccess", "old rules");
  put("server/_next/static/chunks/old.js", "old chunk");
  const server = spawn("python3", ["-m", "pyftpdlib", "-i", "127.0.0.1", "-p", String(port), "-w", "-d", path.join(root, "server"), "-u", "site", "-P", 'p w"d'], { stdio: "ignore" });
  t.after(() => { server.kill(); rmSync(root, { recursive: true, force: true }); });
  await up(port);
  return {
    put,
    read: (file) => readFileSync(path.join(root, file), "utf8"),
    remove: (file) => rmSync(path.join(root, file), { recursive: true }),
    has: (file) => existsSync(path.join(root, file)),
    run: (env = {}) => {
      const result = spawnSync("bash", [script], {
        cwd: root,
        encoding: "utf8",
        env: { PATH: process.env.PATH, HOME: root, FTP_HOST: "127.0.0.1", FTP_PORT: String(port), FTP_USER: "site", FTP_PASSWORD: 'p w"d', FTP_TLS: "off", ...env },
      });
      return { code: result.status, text: `${result.stdout}${result.stderr}` };
    },
  };
}

test("a dry run lists what would be sent and sends nothing", { skip: !hasServer }, async (t) => {
  const s = await site(t);
  const r = s.run();
  assert.equal(r.code, 0, r.text);
  assert.match(r.text, /dry run, 5 files to send, nothing was sent/);
  assert.equal(s.read("server/index.html"), "old home");
  assert.equal(s.has("server/.deploy-manifest"), false);
});

test("live sends every changed file, scripts first and .htaccess last, deletes nothing, and sends only changes after that", { skip: !hasServer }, async (t) => {
  const s = await site(t);
  const first = s.run({ DEPLOY_MODE: "live" });
  assert.equal(first.code, 0, first.text);
  assert.match(first.text, /done, 5 files to send, all sent/);
  assert.ok(first.text.indexOf("_next/static/chunks/new.js") < first.text.indexOf("admissions/index.html"));
  assert.ok(first.text.indexOf("admissions/index.html") < first.text.lastIndexOf(".htaccess"));
  assert.equal(s.read("server/index.html"), "new home");
  assert.equal(s.read("server/courses/b tech (cse)/index.html"), "a page with spaces and brackets");
  assert.equal(s.read("server/.htaccess"), "new rules");
  assert.equal(s.read("server/_next/static/chunks/old.js"), "old chunk"); // open tabs still load the previous build
  assert.match(s.run({ DEPLOY_MODE: "live" }).text, /done, 0 files to send/);
  // the same size, another content: a page that now names a new script must still go
  s.put("out/index.html", "NEW home");
  const again = s.run({ DEPLOY_MODE: "live" });
  assert.match(again.text, /pages and assets: 1 files to send/);
  assert.equal(s.read("server/index.html"), "NEW home");
});

test("a run that stops half way keeps its progress, and the next run sends only the rest", { skip: !hasServer }, async (t) => {
  const s = await site(t);
  for (let i = 0; i < 6; i++) s.put(`out/page-${i}/index.html`, `page ${i}`);
  // a folder where the server must put a file makes that one upload fail
  s.put("server/page-3/index.html/blocker", "x");
  const stopped = s.run({ DEPLOY_MODE: "live", FTP_BATCH: "1" });
  assert.equal(stopped.code, 1, stopped.text);
  assert.match(stopped.text, /the upload stopped after \d+ of 9/);
  const held = s.read("server/.deploy-manifest");
  assert.match(held, /_next\/static\/chunks\/new\.js/);
  assert.doesNotMatch(held, /page-3/);
  assert.equal(s.read("server/.htaccess"), "old rules");
  s.remove("server/page-3/index.html");
  const next = s.run({ DEPLOY_MODE: "live", FTP_BATCH: "4" });
  assert.equal(next.code, 0, next.text);
  assert.match(next.text, /_next\/: 0 files to send/);
  assert.equal(s.read("server/page-3/index.html"), "page 3");
  assert.equal(s.read("server/.htaccess"), "new rules");
  assert.match(s.run({ DEPLOY_MODE: "live" }).text, /done, 0 files to send/);
});

test("a folder without a home page is refused, and so is a wrong password", { skip: !hasServer }, async (t) => {
  const s = await site(t);
  const wrong = s.run({ DEPLOY_MODE: "live", FTP_PATH: "/_next" });
  assert.equal(wrong.code, 1);
  assert.match(wrong.text, /does not look like the live site/);
  assert.equal(s.has("server/_next/index.html"), false);
  const denied = s.run({ DEPLOY_MODE: "live", FTP_PASSWORD: "nope" });
  assert.equal(denied.code, 1);
  assert.doesNotMatch(denied.text, /p w"d|nope/);
  assert.equal(s.read("server/index.html"), "old home");
});

test("the password never travels without TLS to a real host", () => {
  const r = spawnSync("bash", [script], {
    cwd: fileURLToPath(new URL("..", import.meta.url)),
    encoding: "utf8",
    env: { PATH: process.env.PATH, FTP_HOST: "example.com", FTP_USER: "u", FTP_PASSWORD: "p", FTP_TLS: "off" },
  });
  // either there is no build here (first check) or the TLS rule stops it; never a connection
  assert.equal(r.status, 1);
  assert.match(`${r.stdout}${r.stderr}`, /out\/.* is missing|only for a test server/);
});

test("the workflow publishes by FTP when the FTP login is set, by SSH otherwise, and never prints the login", () => {
  assert.match(workflow, /FTP_PASSWORD: \$\{\{ secrets\.FTP_PASSWORD \}\}/);
  assert.match(workflow, /npm run deploy:ftp/);
  assert.match(workflow, /steps\.way\.outputs\.via == 'ftp'/);
  assert.match(workflow, /steps\.way\.outputs\.via == 'ssh'/);
  assert.doesNotMatch(workflow, /echo.*FTP_PASSWORD/);
});
