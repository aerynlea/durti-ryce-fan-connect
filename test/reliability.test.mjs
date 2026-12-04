import test from "node:test";
import assert from "node:assert/strict";
import { localDayKey, millisecondsUntilNextDay, selectShows } from "../lib/schedule.mjs";
import { openWebLink, webLink } from "../lib/external-link.mjs";
import { normalizeProducts, reconcileSelections } from "../lib/catalog.mjs";

const show = (title, eventDate) => ({ title, eventDate });
const past = show("Past", "2026-04-09");
const early = show("Early", "2026-04-10");
const late = show("Late", "2026-04-14");
const undated = show("Undated", null);

test("selects the earliest upcoming show, includes today, and keeps input intact", () => {
  const all = [late, undated, past, early];
  assert.deepEqual(selectShows(all, "2026-04-10"), {
    nextShow: early, visibleShows: [early, late, undated],
  });
  assert.deepEqual(all, [late, undated, past, early]);
});

test("does not treat invalid or unknown dates as the next confirmed show", () => {
  assert.deepEqual(selectShows([past, show("Bad", "2026-02-30"), undated], "2026-04-10"), {
    nextShow: null, visibleShows: [undated],
  });
  assert.deepEqual(selectShows([], "2026-04-10"), { nextShow: null, visibleShows: [] });
});

test("a local midnight rollover removes yesterday's show without changing timezone semantics", () => {
  const before = new Date(2026, 3, 10, 23, 59, 59, 500);
  const after = new Date(2026, 3, 11, 0, 0, 0);
  assert.equal(millisecondsUntilNextDay(before), 500);
  assert.equal(selectShows([early, late], localDayKey(before)).nextShow, early);
  assert.equal(selectShows([early, late], localDayKey(after)).nextShow, late);
});

test("same-day shows retain input order", () => {
  const another = show("Another", "2026-04-10");
  assert.deepEqual(selectShows([another, early], "2026-04-10").visibleShows, [another, early]);
});

test("missing and unsupported links never reach the platform opener", async () => {
  const seen = [];
  const open = (url) => seen.push(url);
  for (const value of [null, undefined, "", "/tickets", "http://example.com", "https://", "https://user@example.com"]) {
    assert.equal(await openWebLink(value, open), false);
  }
  assert.deepEqual(seen, []);
});

test("opens a valid HTTPS link and converts platform rejection into a handled result", async () => {
  const url = "https://example.com/tickets?event=1";
  assert.equal(webLink(" " + url + " "), url);
  assert.equal(await openWebLink(url, (value) => assert.equal(value, url)), true);
  assert.equal(await openWebLink(url, () => Promise.reject(new Error("unavailable"))), false);
});

const variant = (price_cents, options = {}) => ({ active: true, price_cents, ...options });
const row = (id, variants, options = {}) => ({ id, name: id, product_variants: variants, ...options });

test("does not turn missing, negative, inactive, or malformed prices into free items", () => {
  assert.deepEqual(normalizeProducts([
    row("missing", [variant(null)]),
    row("negative", [variant(-1)]),
    row("inactive", [variant(0, { active: false })]),
    row("bad", [variant("2500")]),
    row("empty", []),
  ]), []);
  assert.equal(normalizeProducts([row("explicit-free", [variant(0)])])[0].price, 0);
});

test("preserves valid catalog order and the cheapest available price without duplicates", () => {
  const [item, another] = normalizeProducts([
    row("tee", [variant(2800, { color: "Blue", size: "M" }), variant(2300, { color: "Blue", size: "L" }), variant(1, { active: false, color: "Red" })], { product_url: "https://example.com/tee" }),
    row("tee", [variant(5000)]),
    row("cap", [null, variant(1500)]),
  ]);
  assert.deepEqual([item.id, item.price, item.colors, item.sizes, item.productUrl], ["tee", 23, ["Blue"], ["M", "L"], "https://example.com/tee"]);
  assert.equal(another.id, "cap");
});

test("keeps valid merch choices, replaces stale options, and drops removed products", () => {
  const items = [{ id: "tee", colors: ["Blue", "Red"] }, { id: "cap", colors: ["Black"] }];
  assert.deepEqual(reconcileSelections(items, { tee: "Red", cap: "Old", removed: "Green" }, "colors"), { tee: "Red", cap: "Black" });
});
