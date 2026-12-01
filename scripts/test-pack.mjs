import {
  cpSync,
  mkdirSync,
  rmSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";
import { resolve, join } from "node:path";
import { execFileSync, spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import assert from "node:assert/strict";
import { chromium } from "playwright";

const root = process.cwd();
const output = resolve(".pack-test");
mkdirSync(output, { recursive: true });
const workspace = mkdtempSync(join(output, "run-"));
process.on("exit", () => rmSync(workspace, { recursive: true, force: true }));
function run(cmd, args, cwd = root) {
  return execFileSync(cmd, args, {
    cwd,
    stdio: "inherit",
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
  });
}
run("pnpm", ["--filter", "@logos-indonesia/fe-logos", "build"]);
run("npm", ["pack", "--pack-destination", workspace], resolve("packages/ui"));
const archive = readdirSync(workspace).find((file) => file.endsWith(".tgz"));
for (const file of [
  "pnpm-workspace.yaml",
  "tsconfig.base.json",
  "package.json",
  "pnpm-lock.yaml",
])
  cpSync(file, join(workspace, file));
for (const dir of ["apps/catalog", "fixtures/next"]) {
  const dest = join(workspace, dir);
  cpSync(dir, dest, {
    recursive: true,
    filter: (path) =>
      !["node_modules", "dist", ".next"].includes(path.split("/").pop()),
  });
  const manifest = join(dest, "package.json");
  const data = JSON.parse(readFileSync(manifest, "utf8"));
  data.dependencies["@logos-indonesia/fe-logos"] = "file:../../" + archive;
  writeFileSync(manifest, JSON.stringify(data, null, 2));
}
run("pnpm", ["install", "--prefer-offline", "--no-frozen-lockfile"], workspace);
run("pnpm", ["--filter", "catalog", "build"], workspace);
run("pnpm", ["--filter", "next-consumer", "build"], workspace);

async function withServer(dir, bin, args, inspect) {
  const probe = createServer();
  probe.listen(0, "127.0.0.1");
  await once(probe, "listening");
  const port = probe.address().port;
  await new Promise((resolve) => probe.close(resolve));
  const cwd = join(workspace, dir);
  const proc = spawn(
    join(cwd, "node_modules/.bin", bin),
    [...args, "--port", String(port)],
    { cwd, stdio: "inherit" },
  );
  const url = "http://127.0.0.1:" + port;
  try {
    for (let i = 0; i < 100; i++) {
      if (proc.exitCode !== null) throw Error(bin + " stopped");
      if (
        await fetch(url)
          .then((r) => r.ok)
          .catch(() => false)
      )
        break;
      await new Promise((resolve) => setTimeout(resolve, 150));
    }
    await inspect(url);
  } finally {
    proc.kill();
  }
}

const browser = await chromium.launch(
  process.env.CHROME_CHANNEL ? { channel: process.env.CHROME_CHANNEL } : {},
);
try {
  const context = await browser.newContext({
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  async function checkMenu() {
    const trigger = page.getByRole("button", { name: "Menu", exact: true });
    await trigger.click();
    await page.getByRole("dialog").waitFor();
    await page.keyboard.press("Escape");
    assert(await trigger.evaluate((el) => el === document.activeElement));
  }
  await withServer(
    "apps/catalog",
    "vite",
    ["preview", "--host", "127.0.0.1"],
    async (url) => {
      for (const width of [360, 768, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(url);
        assert.equal(await page.locator(".spec").count(), 20);
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
        const color = (locator) =>
          locator.evaluate((el) => getComputedStyle(el).backgroundColor);
        const sample = page.locator(".theme-test button");
        const baseline = await color(sample);
        await page.getByLabel("Ganti token warna tombol").check();
        await page.waitForFunction(() => getComputedStyle(document.querySelector(".theme-test button")).backgroundColor === "rgb(40, 79, 174)");
        assert.equal(
          await color(
            page.locator("#spec-Button .logos-button-primary").first(),
          ),
          baseline,
        );
        await page.getByLabel("Cari komponen").fill("FormField");
        assert.equal(await page.locator(".spec").count(), 1);
        assert.equal(
          await page
            .getByLabel("Email", { exact: true })
            .getAttribute("aria-invalid"),
          "true",
        );
        await page.locator("summary").click();
        await page.getByRole("button", { name: "Salin kode" }).click();
        assert.match(
          await page.evaluate(() => navigator.clipboard.readText()),
          /import.*FormField/,
        );
        await page.getByText("Lihat contoh dasbor", { exact: true }).click();
        await page
          .getByRole("heading", { name: "Selamat pagi, Rani." })
          .waitFor();
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
        const clock = page.locator(".academy-bar .logos-live-clock time");
        await page.waitForFunction(() => /^\d{2}:\d{2}:\d{2}$/.test(document.querySelector(".academy-clock time")?.textContent ?? ""));
        const initialTime = await clock.textContent();
        await page.waitForFunction(previous => document.querySelector(".academy-clock time").textContent !== previous, initialTime);
        const navbar = page.locator(".academy-bar");
        const brand = page.locator(".logos-side-brand");
        const beforeScroll = [await navbar.boundingBox(), await brand.boundingBox()];
        await page.locator(".academy-content").evaluate(el => { el.scrollTop = el.scrollHeight; });
        assert(await page.locator(".academy-content").evaluate(el => el.scrollTop > 0));
        assert.deepEqual([await navbar.boundingBox(), await brand.boundingBox()], beforeScroll);
        if (width <= 768) await checkMenu();
        await page.getByRole("button", { name: "Selesai", exact: true }).click();
        assert.equal(await page.locator(".course-row").count(), 1);
        await page.getByRole("button", { name: "Lanjut belajar" }).click();
        await page.getByRole("heading", { name: "Memberi umpan balik" }).waitFor();
        await page.getByRole("button", { name: "Tandai selesai" }).click();
        await page.getByRole("heading", { name: "Menyusun rencana komunikasi" }).waitFor();
        await page.getByRole("button", { name: "Tandai selesai" }).click();
        assert.equal(await page.locator(".course-row").count(), 2);
        await page.getByText("2 kelas selesai", { exact: true }).waitFor();
      }
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(url);
      assert.equal(
        await page
          .locator(".theme-test button")
          .evaluate((el) => getComputedStyle(el).transitionDuration),
        "0s",
      );
    },
  );
  await withServer(
    "fixtures/next",
    "next",
    ["start", "-H", "127.0.0.1"],
    async (url) => {
      assert.match(await (await fetch(url)).text(), /Agenda Anda/);
      await page.setViewportSize({ width: 360, height: 800 });
      await page.goto(url);
      await checkMenu();
      assert.equal(
        await page
          .locator(".logos-badge")
          .evaluate((el) => getComputedStyle(el).display),
        "inline-flex",
      );
    },
  );
  assert.deepEqual(errors, []);
  cpSync(join(workspace, archive), join(output, archive));
  console.log("Tarball verified:", archive);
} finally {
  await browser.close();
}
