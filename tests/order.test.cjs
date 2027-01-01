/* Voice order words: what the counter must understand from the shopkeeper. */
const test = require("node:test");
const assert = require("node:assert");
const order = require("../dukaan/order.js");

const goods = [
  { name: "तांदूळ", paise: 5000, unit: "किलो" },
  { name: "साखर", paise: 4500, unit: "किलो" },
  { name: "तेल", paise: 18000, unit: "किलो" },
  { name: "चहा", paise: 30000, unit: "किलो" }
];

test("grams of a kilo item become a fraction of a kilo", () => {
  const r = order.understand("200 ग्राम साखर द्या", goods);
  assert.equal(r.add.length, 1);
  assert.equal(r.add[0][0].name, "साखर");
  assert.equal(r.add[0][1], 0.2);
});

test("Marathi and Hindi number words work: दहा, सहा, दस", () => {
  assert.equal(order.understand("दहा किलो चहा द्या", goods).add[0][1], 10);
  assert.equal(order.understand("सहा किलो तांदूळ", goods).add[0][1], 6);
  assert.equal(order.understand("दस किलो साखर", goods).add[0][1], 10);
});

test("पावशेर is a quarter kilo", () => {
  const r = order.understand("पावशेर तेल द्या", goods);
  assert.equal(r.add.length, 1);
  assert.equal(r.add[0][1], 0.25);
});

test("a price question with an amount answers that amount", () => {
  const r = order.understand("200 ग्राम साखर किती", goods);
  assert.equal(r.ask, true);
  assert.equal(r.qty.length, 1);
  assert.equal(r.qty[0][0].name, "साखर");
  assert.equal(r.qty[0][1], 0.2);
});

test("final finishes the bill and is not treated as an order", () => {
  for (const w of ["फायनल", "फाइनल करो", "बिल बनाओ", "final"]) {
    const r = order.understand(w, goods);
    assert.equal(r.final, true, w);
  }
});

test("an item not in the list is reported, never guessed", () => {
  const r = order.understand("दोन किलो मका द्या", goods);
  assert.equal(r.add.length, 0);
  assert.equal(r.unclear.length, 1);
});

test("Tamil, Punjabi and Marathi number words work with the shop's own item names", () => {
  const ta = order.understand("இரண்டு கிலோ அரிசி", [{ name: "அரிசி", paise: 5000, unit: "கிலோ" }], "ta");
  assert.equal(ta.add.length, 1);
  assert.equal(ta.add[0][1], 2);
  const pa = order.understand("ਦੋ ਕਿਲੋ ਸ਼ੱਕਰ", [{ name: "ਸ਼ੱਕਰ", paise: 4500, unit: "ਕਿਲੋ" }], "pa");
  assert.equal(pa.add.length, 1);
  assert.equal(pa.add[0][1], 2);
  const mr = order.understand("दोन किलो तांदूळ", [{ name: "तांदूळ", paise: 5000, unit: "किलो" }], "mr");
  assert.equal(mr.add.length, 1);
  assert.equal(mr.add[0][1], 2);
});

test("price question and final words work in the other languages", () => {
  const ta = order.understand("200 கிராம் சர்க்கரை எவ்வளவு", [{ name: "சர்க்கரை", paise: 4500, unit: "கிலோ" }], "ta");
  assert.equal(ta.ask, true);
  assert.equal(ta.qty[0][1], 0.2);
  assert.equal(order.understand("ஃபைனல்", [], "ta").final, true);
  const pa = order.understand("2 ਕਿਲੋ ਖੰਡ ਕਿੰਨਾ", [{ name: "ਖੰਡ", paise: 4500, unit: "ਕਿਲੋ" }], "pa");
  assert.equal(pa.ask, true);
  assert.equal(pa.qty[0][1], 2);
  const bn = order.understand("বিল বানাও", [], "bn");
  assert.equal(bn.final, true);
});
