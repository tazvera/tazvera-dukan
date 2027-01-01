/* Udhar khata: works on the phone alone. Money is kept in paise, so sums are exact. */
"use strict";
(function () {
  const KEY = "tazvera_khata_v1"; /* the only thing this page reads or writes */
  const $ = function (id) { return document.getElementById(id); };
  const rupees = function (p) { return "₹" + (p / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 }); };
  const good = function (r) {
    return r && typeof r.name === "string" && r.name.length > 0 && r.name.length <= 40 &&
      Number.isInteger(r.paise) && r.paise > 0 && r.paise <= 1e9 && (r.kind === "udhar" || r.kind === "jama");
  };
  let rows = [], broken = false;
  try {
    const kept = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (!Array.isArray(kept) || !kept.every(good)) throw new Error("bad");
    rows = kept;
  } catch (e) { broken = true; } /* never write over a book that cannot be read */

  function say(text) {
    $("say").textContent = text;
    $("face").classList.remove("talk");
    void $("face").getBoundingClientRect();
    $("face").classList.add("talk");
  }
  function keep(next) {
    if (broken) { say("पुराना खाता पढ़ा नहीं गया, इसलिए कुछ नहीं बदला।"); return false; }
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) { say("सेव नहीं हो पाया। फ़ोन में जगह देखिए।"); return false; }
    rows = next;
    draw();
    return true;
  }
  function balances() {
    const m = new Map();
    rows.forEach(function (r) { m.set(r.name, (m.get(r.name) || 0) + (r.kind === "udhar" ? r.paise : -r.paise)); });
    return m;
  }
  function draw() {
    const m = balances();
    let total = 0;
    $("list").textContent = "";
    $("names").textContent = "";
    Array.from(m).sort(function (a, b) { return b[1] - a[1]; }).forEach(function (x) {
      if (x[1] > 0) total += x[1];
      const li = document.createElement("li"), who = document.createElement("span"), much = document.createElement("b");
      who.textContent = x[0];
      much.textContent = x[1] < 0 ? rupees(-x[1]) + " आगे से जमा" : rupees(x[1]);
      much.className = x[1] > 0 ? "due" : "ok";
      li.append(who, much);
      li.addEventListener("click", function () { $("name").value = x[0]; $("amount").focus(); });
      $("list").appendChild(li);
      const o = document.createElement("option");
      o.value = x[0];
      $("names").appendChild(o);
    });
    $("total").textContent = "कुल लेना बाकी: " + rupees(total);
  }
  $("f").addEventListener("submit", function (e) {
    e.preventDefault();
    const name = $("name").value.trim().replace(/\s+/g, " ");
    const paise = Math.round(Number($("amount").value) * 100);
    const kind = e.submitter && e.submitter.value;
    const row = { name: name, paise: paise, kind: kind, when: new Date().toISOString() };
    if (!good(row)) { say("नाम, रकम और उधार या जमा सही चुनिए।"); return; }
    if (!keep(rows.concat(row))) return;
    const left = balances().get(name);
    say("लिख लिया। " + name + (left < 0 ? " के " + rupees(-left) + " आगे से जमा हैं।" : " पर बाकी " + rupees(left) + "।"));
    $("f").reset();
  });
  $("undo").addEventListener("click", function () {
    const last = rows[rows.length - 1];
    if (!last) { say("खाता खाली है।"); return; }
    const what = last.name + ", " + rupees(last.paise) + (last.kind === "jama" ? " जमा" : " उधार");
    if (window.confirm(what + " हटाएँ?") && keep(rows.slice(0, -1))) say("हटा दिया: " + what);
  });
  $("save").addEventListener("click", function () {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(rows)], { type: "application/json" }));
    a.download = "khata-backup-" + new Date().toISOString().slice(0, 10) + ".json";
    a.click();
    say("बैकअप फ़ाइल डाउनलोड में रखी है।");
  });
  $("load").addEventListener("change", async function () {
    const file = this.files[0];
    this.value = "";
    if (!file) return;
    try {
      const next = JSON.parse(await file.text());
      if (!Array.isArray(next) || !next.every(good)) throw new Error("bad");
      if (window.confirm("अभी का खाता हटकर बैकअप वाला आएगा। ठीक है?") && keep(next)) say("बैकअप वापस आ गया।");
    } catch (e) { say("यह खाते की बैकअप फ़ाइल नहीं है।"); }
  });
  draw();
  if (broken) say("पुराना खाता पढ़ा नहीं गया। कुछ मत मिटाइए, मुझे बताइए।");
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("/khata/sw.js", { scope: "/khata/" }).catch(function () {});
})();
