// Self-check for PPh 21 TER logic in index.html. No deps. Run: node test.mjs
// Verifies TER table integrity + category mapping + monthly calc against worked examples.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const script = html.split("<script>")[1].split("</script>")[0];

// Eval the TER constants + pure functions in an isolated sandbox.
const grab = (name) => {
  const re = new RegExp("function " + name + "\\b[\\s\\S]*?\\n}", "m");
  const m = script.match(re);
  if (!m) throw new Error("could not extract " + name);
  return m[0];
};
const grabConst = (name) => {
  const i = script.indexOf("const " + name + " =");
  if (i < 0) throw new Error("could not find const " + name);
  // find matching end: read until the line that closes the object then ';'
  const sub = script.slice(i);
  const end = sub.indexOf("};");
  return sub.slice(0, end + 2);
};

const fn = new Function(
  grabConst("TER") + "\n" +
  grabConst("PTKP_TO_CAT") + "\n" +
  grab("rupiah") + "\n" + grab("terCategory") + "\n" +
  grab("terRate") + "\n" + grab("hitungPph21") + "\n" +
  "return { TER, PTKP_TO_CAT, rupiah, terCategory, terRate, hitungPph21 };"
)();
const { TER, PTKP_TO_CAT, rupiah, terCategory, terRate, hitungPph21 } = fn;

// --- rupiah formatting ---
assert.equal(rupiah(0), "Rp 0");
assert.equal(rupiah(2750000), "Rp 2.750.000");
assert.equal(rupiah(149.6), "Rp 150"); // rounds

// --- TER table integrity: monotonic ascending brackets, last = Infinity, rates 0..34 ---
for (const cat of ["A","B","C"]) {
  const t = TER[cat];
  assert.ok(t.length > 10, cat + " too short");
  let prevMax = -1, prevRate = -1;
  for (const [max, rate] of t) {
    assert.ok(max > prevMax, `TER ${cat} max not ascending at ${max}`);
    assert.ok(rate >= prevRate, `TER ${cat} rate not non-decreasing at ${rate}`);
    assert.ok(rate >= 0 && rate <= 34, `TER ${cat} rate out of range: ${rate}`);
    prevMax = max; prevRate = rate;
  }
  assert.equal(t[t.length-1][0], Infinity, cat + " last bracket must be Infinity");
  assert.equal(t[t.length-1][1], 34, cat + " top rate must be 34%");
}

// --- category mapping (PMK 168/2023 Lampiran) ---
assert.equal(terCategory("TK/0"), "A");
assert.equal(terCategory("K/0"), "A");
assert.equal(terCategory("TK/2"), "B");
assert.equal(terCategory("K/2"), "B");
assert.equal(terCategory("K/3"), "C");

// --- terRate lookups (boundary checks against the hardcoded tables) ---
// TER A: <=5.4jt => 0%
assert.equal(terRate("A", 5400000), 0);
assert.equal(terRate("A", 5400001), 0.0025);   // next bracket 0.25%
// TER A: 5jt income, TK/0 => 0% (below first bracket)
assert.equal(terRate("A", 5000000), 0);
// TER A: 10jt => within 2% bracket (<=10.05jt)
assert.equal(terRate("A", 10000000), 0.02);
// TER B: <=6.2jt => 0%
assert.equal(terRate("B", 6200000), 0);
assert.equal(terRate("B", 6200001), 0.0025);
// TER C: <=6.6jt => 0%
assert.equal(terRate("C", 6600000), 0);
assert.equal(terRate("C", 6600001), 0.0025);
// very high income hits 34%
assert.equal(terRate("A", 2000000000), 0.34);

// --- worked example: DJP-style. TK/0, bruto 10jt => TER A 2% => PPh 200k ---
{
  const c = hitungPph21({pokok:10000000,tunjTetap:0,tunjVar:0,ptkp:"TK/0",
    bpjsKes:false,bpjsJht:false,bpjsJp:false});
  assert.equal(c.cat, "A");
  assert.equal(c.rate, 0.02);
  assert.equal(c.pph21, 200000);
  assert.equal(c.takeHome, 9800000);
}

// --- example with BPJS deductions ---
{
  const c = hitungPph21({pokok:5000000,tunjTetap:500000,tunjVar:0,ptkp:"TK/0",
    bpjsKes:true,bpjsJht:true,bpjsJp:true});
  // bruto 5.5jt => TER A <=5.65jt => 0.25%
  assert.equal(c.bruto, 5500000);
  assert.equal(c.rate, 0.0025);
  assert.equal(c.pph21, 13750);          // 5.5jt * 0.25%
  assert.equal(c.potKes, 50000);          // 1% of pokok
  assert.equal(c.potJht, 100000);         // 2% of pokok
  assert.equal(c.potJp, 50000);           // 1% of pokok
  assert.equal(c.totalPotongan, 213750);
  assert.equal(c.takeHome, 5500000 - 213750);
}

// --- low income, no tax ---
{
  const c = hitungPph21({pokok:4000000,tunjTetap:0,tunjVar:0,ptkp:"K/0",
    bpjsKes:false,bpjsJht:false,bpjsJp:false});
  assert.equal(c.pph21, 0); // below TER A first bracket
  assert.equal(c.takeHome, 4000000);
}

console.log("All checks passed.");
