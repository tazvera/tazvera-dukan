/* Understands "1 किलो चीनी, आधा किलो मूंगफली". Anything unclear is reported, never guessed. */
"use strict";
(function (root) {
  const WORDS = { "आधा": 0.5, "अर्धा": 0.5, "half": 0.5, "पाव": 0.25, "पावशेर": 0.25, "पावशेरा": 0.25, "quarter": 0.25, "सव्वा": 1.25, "सवा": 1.25, "डेढ़": 1.5, "डेढ": 1.5, "दीड": 1.5, "ढाई": 2.5, "अडीच": 2.5,
    "एक": 1, "one": 1, "दो": 2, "दोन": 2, "two": 2, "तीन": 3, "three": 3, "चार": 4, "four": 4, "पांच": 5, "पाँच": 5, "पाच": 5, "five": 5,
    "सहा": 6, "छह": 6, "छः": 6, "six": 6, "सात": 7, "seven": 7, "आठ": 8, "eight": 8, "नऊ": 9, "नौ": 9, "nine": 9,
    "दहा": 10, "दस": 10, "ten": 10, "अकरा": 11, "बारा": 12, "पंधरा": 15, "पंद्रह": 15, "वीस": 20, "वीस": 20, "पंचवीस": 25, "तीस": 30, "पन्नास": 50, "पचास": 50, "शंभर": 100, "सौ": 100 };
  const UNITS = [["g", /^(ग्राम|gram|grams|gm|g)$/], ["kg", /^(किलो|कीलो|kg|kilo|kilos)$/], ["ml", /^(मिली|ml)$/], ["l", /^(लीटर|लिटर|litre|liter|l)$/], ["n", /^(नग|piece|pieces|pc)$/]];
  /* the same number words in the other Indian languages */
  const LANG_WORDS = {"sa": {"एकम्": 1, "द्वे": 2, "त्रीणि": 3, "चत्वारि": 4, "पञ्च": 5, "षट्": 6, "सप्त": 7, "अष्ट": 8, "नव": 9, "दश": 10, "अर्धम्": 0.5, "चतुर्थांशः": 0.25}, "sat": {"ᱢᱤᱫ": 1, "ᱵᱟᱨ": 2, "ᱯᱮ": 3, "ᱯᱩᱱ": 4, "ᱢᱚᱬᱮ": 5, "ᱛᱩᱨᱩᱭ": 6, "ᱮᱭᱟᱭ": 7, "ᱤᱨᱟᱹᱞ": 8, "ᱟᱨᱮ": 9, "ᱜᱮᱞ": 10, "ᱟᱫᱷᱟ": 0.5, "ᱯᱩᱱ ᱵᱷᱟᱜᱽ ᱢᱤᱫ": 0.25}, "ur": {"ایک": 1, "دو": 2, "تین": 3, "چار": 4, "پانچ": 5, "چھ": 6, "سات": 7, "آٹھ": 8, "نو": 9, "دس": 10, "آدھا": 0.5, "چوتھائی": 0.25}, "mni": {}, "ks": {"اَکھ": 1, "دۄی": 2, "ترٛےٚ": 3, "ژور": 4, "پانٛژھ": 5, "شےٚ": 6, "سَتھ": 7, "أٹھ": 8, "نَو": 9, "دَہ": 10, "اَدھ": 0.5, "چوتھٲیی": 0.25}, "te": {"ఒకటి": 1, "రెండు": 2, "మూడు": 3, "నాలుగు": 4, "ఐదు": 5, "ఆరు": 6, "ఏడు": 7, "ఎనిమిది": 8, "తొమ్మిది": 9, "పది": 10, "అర": 0.5, "పావు": 0.25}, "ml": {"ഒന്ന്": 1, "രണ്ട്": 2, "മൂന്ന്": 3, "നാല്": 4, "അഞ്ച്": 5, "ആറ്": 6, "ഏഴ്": 7, "എട്ട്": 8, "ഒമ്പത്": 9, "പത്ത്": 10, "അര": 0.5, "കാൽ": 0.25}, "kn": {"ಒಂದು": 1, "ಎರಡು": 2, "ಮೂರು": 3, "ನಾಲ್ಕು": 4, "ಐದು": 5, "ಆರು": 6, "ಏಳು": 7, "ಎಂಟು": 8, "ಒಂಬತ್ತು": 9, "ಹತ್ತು": 10, "ಅರ್ಧ": 0.5, "ಕಾಲು": 0.25}, "brx": {"से": 1, "नै": 2, "थाम": 3, "ब्रै": 4, "बा": 5, "द": 6, "स्नि": 7, "दाइन": 8, "गु": 9, "जि": 10, "आदा": 0.5, "खावसे": 0.25}, "ta": {"ஒன்று": 1, "இரண்டு": 2, "மூன்று": 3, "நான்கு": 4, "ஐந்து": 5, "ஆறு": 6, "ஏழு": 7, "எட்டு": 8, "ஒன்பது": 9, "பத்து": 10, "அரை": 0.5, "கால்": 0.25}, "sd": {"हिक": 1, "ब": 2, "टिन": 3, "चार": 4, "पंज": 5, "छह": 6, "सत्त": 7, "अठ": 8, "न": 9, "डह": 10, "अध": 0.5, "चौथाई": 0.25}, "as": {"এক": 1, "দুই": 2, "তিনি": 3, "চাৰি": 4, "পাঁচ": 5, "ছয়": 6, "সাত": 7, "আঠ": 8, "ন": 9, "দহ": 10, "আধা": 0.5, "এক চতুৰ্থাংশ": 0.25}, "ne": {"एक": 1, "दुई": 2, "तीन": 3, "चार": 4, "पाँच": 5, "छ": 6, "सात": 7, "आठ": 8, "नौ": 9, "दस": 10, "आधा": 0.5, "चौथाइ": 0.25}, "pa": {"ਇੱਕ": 1, "ਦੋ": 2, "ਤਿੰਨ": 3, "ਚਾਰ": 4, "ਪੰਜ": 5, "ਛੇ": 6, "ਸੱਤ": 7, "ਅੱਠ": 8, "ਨੌਂ": 9, "ਦਸ": 10, "ਅੱਧਾ": 0.5, "ਚੌਥਾਈ": 0.25}, "mai": {"एक": 1, "दू": 2, "तीन": 3, "चारि": 4, "पाँच": 5, "छह": 6, "सात": 7, "आठ": 8, "नौ": 9, "दस": 10, "आधा": 0.5, "चौथाई": 0.25}, "doi": {"इक": 1, "दो": 2, "त्रै": 3, "चार": 4, "पंज": 5, "छे": 6, "सत": 7, "अठ": 8, "नौ": 9, "दस": 10, "अद्धा": 0.5, "चौथाई": 0.25}, "bn": {"এক": 1, "দুই": 2, "তিন": 3, "চার": 4, "পাঁচ": 5, "ছয়": 6, "সাত": 7, "আট": 8, "নয়": 9, "দশ": 10, "আধা": 0.5, "এক চতুর্থাংশ": 0.25}, "or": {"ଏକ": 1, "ଦୁଇ": 2, "ତିନି": 3, "ଚାରି": 4, "ପାଞ୍ଚ": 5, "ଛଅ": 6, "ସାତ": 7, "ଆଠ": 8, "ନଅ": 9, "ଦଶ": 10, "ଅଧା": 0.5, "ଚତୁର୍ଥାଂଶ": 0.25}, "kok": {"एक": 1, "दोन": 2, "तीन": 3, "चार": 4, "पांच": 5, "स": 6, "सात": 7, "आठ": 8, "णव": 9, "धा": 10, "अर्दो": 0.5, "पाव": 0.25}, "gu": {"એક": 1, "બે": 2, "ત્રણ": 3, "ચાર": 4, "પાંચ": 5, "છ": 6, "સાત": 7, "આઠ": 8, "નવ": 9, "દસ": 10, "અડધો": 0.5, "પાણો": 0.25}};
  const LANG_UNITS = {"sa": {"kg": "किलो", "g": "ग्रामः", "l": "लीटरम्", "n": "नगम्"}, "sat": {"kg": "ᱠᱤᱞᱳ", "g": "ᱜᱨᱟᱢ", "l": "ᱞᱤᱴᱟᱨ", "n": "ᱱᱚᱜᱽ"}, "ur": {"kg": "کلو", "g": "گرام", "l": "لیٹر", "n": "نَگ"}, "mni": {"n": "नग"}, "ks": {"kg": "کِلو", "g": "گرام", "l": "لیٖٹَر", "n": "نَگ"}, "te": {"kg": "కిలో", "g": "గ్రాము", "l": "లీటరు", "n": "నగ"}, "ml": {"kg": "കിലോ", "g": "ഗ്രാം", "l": "ലിറ്റർ", "n": "എണ്ണം"}, "kn": {"kg": "ಕೆಜಿ", "g": "ಗ್ರಾಂ", "l": "ಲೀಟರ್", "n": "ತುಂಡು"}, "brx": {"kg": "किलो", "g": "ग्राम", "l": "लिटर", "n": "नग"}, "ta": {"kg": "கிலோ", "g": "கிராம்", "l": "லிட்டர்", "n": "எண்ணிக்கை"}, "sd": {"kg": "किलो", "g": "ग्राम", "l": "लीटर", "n": "नग"}, "as": {"kg": "কেজি", "g": "গ্ৰাম", "l": "লিটাৰ", "n": "টা টুকুৰা"}, "ne": {"kg": "किलो", "g": "ग्राम", "l": "लिटर", "n": "नगद"}, "pa": {"kg": "ਕਿਲੋ", "g": "ਗ੍ਰਾਮ", "l": "ਲੀਟਰ", "n": "ਨਗ"}, "mai": {"kg": "किलो", "g": "ग्राम", "l": "लीटर", "n": "नग"}, "doi": {"kg": "किलो", "g": "ग्राम", "l": "लीटर", "n": "नग"}, "bn": {"kg": "কেজি", "g": "গ্রাম", "l": "লিটার", "n": "টিপসই"}, "or": {"kg": "କିଲୋଗ୍ରାମ", "g": "ଗ୍ରାମ୍", "l": "ଲିଟର", "n": "ଖଣ୍ଡ"}, "kok": {"kg": "किलो", "g": "ग्राम", "l": "लिटर", "n": "नग"}, "gu": {"kg": "કિલો", "g": "ગ્રામ", "l": "લિટર", "n": "નંગ"}};
  /* the price question and the final words in the other Indian languages */
  const LANG_ASK = {"doi": ["किन्ना", "भाव"], "ta": ["எவ்வளவு", "பில்"], "as": ["কিমান", "মূল্য"], "mni": ["ꯀꯌꯥꯝꯅꯥ", "ꯃꯃꯜ"], "kn": ["ಎಷ್ಟು", "ಬೆಲೆ"], "kok": ["कितले भाव आसात", "कितले", "भाव"], "brx": ["बेसेबां", "बेसेन"], "ks": ["کتیاہ", "ریٹ"], "pa": ["ਕਿੰਨਾ", "ਭਾਵ"], "ne": ["कति", "भाव"], "sd": ["कुल", "भाअ"], "ur": ["کتنا", "ریٹ"], "or": ["କେତେ", "ମୂଲ୍ୟ"], "ml": ["എത്ര", "വില"], "gu": ["કેટલો", "ભાવ"], "sa": ["कति", "भाव"], "mai": ["कतेक", "भाव"], "sat": ["ᱛᱤᱱᱟᱹᱜ", "ᱫᱟᱢ"], "bn": ["কত", "টাকা"], "te": ["ఎంత", "భావం"]};
  const LANG_FINAL = {"doi": ["बिल बनाओ", "फाइनल"], "ta": ["போடணும்", "ஃபைனல்"], "as": ["বিল বনাওক", "চূড়ান্ত"], "mni": ["ꯕꯤꯜ ꯁꯦꯝꯃꯨ", "ꯑꯔꯣꯏꯕꯥ"], "kn": ["ಬಿಲ್ ಮಾಡಿ", "ಫೈನಲ್"], "kok": ["बिल तयार करात", "फायनल"], "brx": ["बिल बानाय", "जोबथा"], "ks": ["بل بناو", "فائنل"], "pa": ["ਬਿੱਲ ਬਣਾਓ", "ਫਾਈਨਲ"], "ne": ["बिल बनाउनुहोस्", "अन्तिम"], "sd": ["बिल ठाहियो", "फाइनल"], "ur": ["بل بنائیں", "فائنل"], "or": ["ବିଲ୍ ତିଆରି କରନ୍ତୁ", "ଚୂଡ଼ାନ୍ତ"], "ml": ["ബിൽ ഉണ്ടാക്കുക", "ഫൈനൽ"], "gu": ["બિલ બનાવો", "ફાઇનલ"], "sa": ["बिलं रचय", "अन्तिमम्"], "mai": ["बिल बनाउ", "अंतिम"], "sat": ["ᱵᱤᱞ ᱵᱮᱱᱟᱣ ᱢᱮ", "ᱢᱩᱪᱟᱹᱫ"], "bn": ["বিল বানাও", "ফাইনাল"], "te": ["బిల్ తయారు చేయండి", "ఫైనల్"]};
  const ASK = /भाव|दर |दर$|किंमत|कीमत|कितने|कितना|किती|price|rate|how much/;
  /* "फायनल" / "बिल बनाओ" — the bill is finished, print it */
  const FINAL = /(फायनल|फाइनल|फायनल कर|final|बिल बन|बिल कर|बिल दे|पक्की पर्ची|पक्की पावती|पर्ची छाप|print bill)/;
  const clean = function (t) {
    return String(t || "").toLowerCase().normalize("NFC").replace(/[०-९]/g, function (d) { return "०१२३४५६७८९".indexOf(d); })
      .replace(/(\d)(?=[^\d.\s])/g, "$1 ").replace(/\s+/g, " ").trim();
  };
  const unitOf = function (w, lang) {
    const u = UNITS.find(function (x) { return x[1].test(w); });
    if (u) return u[0];
    const own = (LANG_UNITS[lang] || {});
    const hit = Object.keys(own).find(function (k) { return own[k] === w; });
    return hit || "";
  };
  const numberIn = function (w, lang) { const own = LANG_WORDS[lang] || {}; return own[w] !== undefined ? own[w] : WORDS[w]; };
  function findItem(part, goods) {
    let best = null, len = 0;
    const padded = " " + part + " ";
    goods.forEach(function (g) {
      [g.name].concat(g.also || []).forEach(function (n) {
        const k = clean(n);
        if (k && k.length > len && padded.indexOf(" " + k + " ") >= 0) { best = g; len = k.length; }
      });
    });
    return best;
  }
  /* the amount asked in a price question: [{ item, qty }] in the item's own unit, else [] */
  function askedQty(parts, goods, lang) {
    const out = [];
    parts.forEach(function (p) {
      const g = findItem(p, goods);
      if (!g) return;
      const words = p.split(" ");
      const numbers = words.map(function (w) { return /^\d+(\.\d+)?$/.test(w) ? Number(w) : numberIn(w, lang); }).filter(function (n) { return n !== undefined; });
      if (numbers.length !== 1) return;
      const said = words.map(function (w) { return unitOf(w, lang); }).filter(Boolean)[0] || "", sold = unitOf(clean(g.unit), lang);
      let q = numbers[0];
      if (said === "g" && sold === "kg") q /= 1000;
      else if (said === "ml" && sold === "l") q /= 1000;
      else if (said && said !== sold) return;
      if (q > 0 && q <= 10000) out.push([g, q]);
    });
    return out;
  }
  /* -> { final: true } for "फायनल", { ask: true, items, qty } for a price question, else { add: [[item, qty]], unclear: [text] } */
  function understand(message, goods, lang) {
    const text = clean(message).replace(/[?!।]/g, " ");
    const ownFinal = LANG_FINAL[lang] || [], ownAsk = LANG_ASK[lang] || [];
    if (FINAL.test(text) || ownFinal.some(function (w) { return w && text.indexOf(w) >= 0; })) return { final: true };
    const parts = text.split(/,| और | आणि | and |\+/).map(function (p) { return p.replace(/\s+/g, " ").trim(); }).filter(Boolean);
    if (ASK.test(text) || ownAsk.some(function (w) { return w && text.indexOf(w) >= 0; })) return { ask: true, items: parts.map(function (p) { return findItem(p, goods); }).filter(Boolean), qty: askedQty(parts, goods, lang) };
    const add = [], unclear = [];
    parts.forEach(function (p) {
      const g = findItem(p, goods), words = p.split(" ");
      const numbers = words.map(function (w) { return /^\d+(\.\d+)?$/.test(w) ? Number(w) : numberIn(w, lang); }).filter(function (n) { return n !== undefined; });
      if (!g || numbers.length !== 1) { unclear.push(p); return; }
      const said = words.map(function (w) { return unitOf(w, lang); }).filter(Boolean)[0] || "", sold = unitOf(clean(g.unit), lang);
      let q = numbers[0];
      if (said === "g" && sold === "kg") q /= 1000;
      else if (said === "ml" && sold === "l") q /= 1000;
      else if (said && said !== sold) { unclear.push(p); return; }
      if (q > 0 && q <= 10000) add.push([g, q]); else unclear.push(p);
    });
    return { ask: false, add: add, unclear: unclear };
  }
  root.understand = understand;
  root.askedQty = askedQty;
})(typeof window === "undefined" ? module.exports : window);
