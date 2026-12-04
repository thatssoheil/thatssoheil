import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { NextRequest } from "next/server.js";
import test from "node:test";
import vm from "node:vm";

const { isProductionHost, middleware } = await import("../src/middleware.ts");

const layoutSource = readFileSync(
  fileURLToPath(new URL("../src/app/layout.tsx", import.meta.url)),
  "utf8",
);
const bootstrapMatches = [
  ...layoutSource.matchAll(/__html:\s*`([\s\S]*?)`/g),
];
assert.equal(
  bootstrapMatches.length,
  1,
  "layout.tsx must contain exactly one inline theme bootstrap",
);
const themeBootstrap = bootstrapMatches[0][1];

// The production design system schedules the theme by local hour
// (light 07:00-18:00) with a 24 hour manual override kept in localStorage.
const OVERRIDE_KEY = "thatssoheil-theme-override";

function runThemeBootstrap({ hour = 12, storedValue = null, storageFailure = null }) {
  const classes = new Set();
  const rootStyle = {
    colorScheme: "",
    setProperty() {},
  };
  const root = {
    classList: {
      add(name) {
        classes.add(name);
      },
      toggle(name, force) {
        if (force) classes.add(name);
        else classes.delete(name);
      },
    },
    setAttribute(name, value) {
      attributes.set(name, value);
    },
    style: rootStyle,
  };
  const attributes = new Map();
  const document = { documentElement: root, head: { appendChild() {}, removeChild() {} } };
  const localStorage = {
    getItem(key) {
      if (storageFailure instanceof Error) throw storageFailure;
      return key === OVERRIDE_KEY ? storedValue : null;
    },
    setItem() {},
    removeItem() {},
  };
  const window = {
    get localStorage() {
      if (storageFailure === "getter") throw new Error("storage unavailable");
      return localStorage;
    },
    matchMedia() {
      return { matches: false };
    },
    innerWidth: 1280,
    innerHeight: 800,
    addEventListener() {},
  };
  const history = { scrollRestoration: "auto" };
  const fixed = new Date(2026, 11, 3, hour, 0, 0).getTime();
  class FixedDate extends Date {
    constructor(...args) {
      if (args.length === 0) super(fixed);
      else super(...args);
    }
    static now() {
      return fixed;
    }
  }

  vm.runInNewContext(
    themeBootstrap,
    { document, window, history, Date: FixedDate },
    { timeout: 1000 },
  );
  return { dark: classes.has("dark"), colorScheme: rootStyle.colorScheme };
}

test("real layout bootstrap follows the day/night schedule", async (t) => {
  await t.test("daytime resolves light", () => {
    const result = runThemeBootstrap({ hour: 12 });
    assert.equal(result.dark, false);
    assert.equal(result.colorScheme, "light");
  });
  await t.test("night resolves dark", () => {
    const result = runThemeBootstrap({ hour: 23 });
    assert.equal(result.dark, true);
    assert.equal(result.colorScheme, "dark");
  });
});

test("real layout bootstrap lets a live manual override win over the schedule", async (t) => {
  // A far-future expiry keeps the override live regardless of the fixed test clock.
  const later = 4102444800000;
  await t.test("override light wins at night", () => {
    const result = runThemeBootstrap({
      hour: 23,
      storedValue: JSON.stringify({ theme: "light", expiresAt: later }),
    });
    assert.equal(result.dark, false);
  });
  await t.test("override dark wins during the day", () => {
    const result = runThemeBootstrap({
      hour: 12,
      storedValue: JSON.stringify({ theme: "dark", expiresAt: later }),
    });
    assert.equal(result.dark, true);
  });
});

test("real layout bootstrap ignores an expired override record", () => {
  const result = runThemeBootstrap({
    hour: 12,
    storedValue: JSON.stringify({ theme: "dark", expiresAt: 0 }),
  });
  assert.equal(result.dark, false);
});

test("real layout bootstrap falls back to the schedule when storage fails", async (t) => {
  await t.test("getItem throws", () => {
    const result = runThemeBootstrap({
      hour: 23,
      storageFailure: new Error("blocked"),
    });
    assert.equal(result.dark, true);
  });
  await t.test("localStorage getter throws", () => {
    const result = runThemeBootstrap({ hour: 12, storageFailure: "getter" });
    assert.equal(result.dark, false);
  });
});

const hostCases = [
  ["production apex", "thatssoheil.website", true],
  ["production www", "www.thatssoheil.website", true],
  ["production apex with HTTPS port", "thatssoheil.website:443", true],
  ["production www with alternate port", "WWW.THATSSOHEIL.WEBSITE:8443", true],
  ["case-insensitive production host", "THATSSOHEIL.WEBSITE", true],
  ["canonical branch preview", "dev.preview.thatssoheil.website", false],
  ["nested branch preview", "feature.preview.thatssoheil.website", false],
  ["bare preview alias", "preview.thatssoheil.website", false],
  ["workers.dev preview", "dev-thatssoheil.nodeontop.workers.dev", false],
  ["arbitrary workers.dev host", "preview.workers.dev", false],
  ["empty host", "", false],
  ["null host", null, false],
  // The helper classifies the supplied Host value; it cannot authenticate it.
  ["spoofed production Host value", "thatssoheil.website", true],
];

test("isProductionHost truth table uses normalized raw Host values", async (t) => {
  for (const [label, host, expected] of hostCases) {
    await t.test(label, () => {
      assert.equal(isProductionHost(host), expected);
    });
  }
});

function makeRequest(hostHeader, urlHost = hostHeader) {
  const url = new URL(`http://${urlHost}/path?from=test`);
  return new NextRequest(url, { headers: new Headers({ host: hostHeader }) });
}

const expectedSecurityHeaders = {
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; object-src 'none'; connect-src 'self' https://cloudflareinsights.com; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
  "Strict-Transport-Security": "max-age=31536000",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Content-Type-Options": "nosniff",
};

test("middleware response includes the five exact security headers and host policy", async (t) => {
  const cases = [
    { label: "production", host: "thatssoheil.website", noindex: false },
    { label: "branch preview", host: "dev.preview.thatssoheil.website", noindex: true },
    { label: "workers.dev preview", host: "preview.workers.dev", noindex: true },
  ];

  for (const { label, host, noindex } of cases) {
    await t.test(label, () => {
      const response = middleware(makeRequest(host));
      for (const [name, expected] of Object.entries(expectedSecurityHeaders)) {
        assert.equal(response.headers.get(name), expected, `${name} on ${label}`);
      }
      assert.equal(
        response.headers.get("X-Robots-Tag"),
        noindex ? "noindex, nofollow" : null,
      );
    });
  }
});

test("middleware classifies the raw Host header, not nextUrl.hostname", () => {
  const response = middleware(
    makeRequest("dev.preview.thatssoheil.website", "thatssoheil.website"),
  );
  assert.equal(response.headers.get("X-Robots-Tag"), "noindex, nofollow");

  // A caller able to supply a production-looking Host is classified as production.
  // This is host normalization, not an origin-authentication boundary.
  const spoofedProductionHost = middleware(
    makeRequest("thatssoheil.website", "dev.preview.thatssoheil.website"),
  );
  assert.equal(spoofedProductionHost.headers.get("X-Robots-Tag"), null);
});

test("bare dev Host with a port redirects to the canonical HTTPS preview", () => {
  const response = middleware(
    makeRequest("preview.thatssoheil.website:8080", "preview.thatssoheil.website:8080"),
  );
  assert.equal(response.status, 307);
  assert.equal(
    response.headers.get("Location"),
    "https://dev.preview.thatssoheil.website/path?from=test",
  );
  // This branch returns before the normal response policy; the canonical preview
  // response itself is covered above.
  assert.equal(response.headers.get("X-Robots-Tag"), null);
});
