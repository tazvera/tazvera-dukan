/* Customer screen: take the order, say the total, print only after "yes". */
"use strict";
(function () {
  const $ = function (id) { return document.getElementById(id); };
  const W = {
hi: { hello: "नमस्ते! क्या चाहिए?", total: "कुल", ask: "पर्ची निकालूँ? हाँ या नहीं।", done: "धन्यवाद! पर्ची लीजिए।", no: "ठीक है, रद्द किया।", unclear: "यह समझ नहीं आया:", none: "यह सामान नहीं मिला।", setup: "मालिक पहले भाव की फ़ाइल जोड़ें।", type: "सामान लिखिए", hear: "सुन नहीं पाया। लिखकर बताइए।" },
mr: { hello: "नमस्कार! काय पाहिजे?", total: "एकूण", ask: "पावती काढू का? हो किंवा नाही.", done: "धन्यवाद! पावती घ्या.", no: "ठीक आहे, रद्द केले.", unclear: "हे समजले नाही:", none: "ही वस्तू मिळाली नाही.", setup: "मालकाने आधी भावाची फाईल जोडावी.", type: "सामान लिहा", hear: "ऐकू आले नाही. लिहून सांगा." },
en: { hello: "Hello! What would you like?", total: "Total", ask: "Print the slip? Say yes or no.", done: "Thank you! Take your slip.", no: "All right, cancelled.", unclear: "I did not understand:", none: "That item was not found.", setup: "The owner needs to add the price list first.", type: "Type your order", hear: "I could not hear. Please type." },
sa: { hello: "नमस्ते! किम् आवश्यकम्?", total: "आहत्य", ask: "चीटिकां निष्कासयामि? आम् वा न।", done: "धन्यवादः! चीटिकां गृह्णातु।", no: "सम्यक्, निरस्तम्।", unclear: "एतत् न अवगतम्:", none: "एषा सामग्री सूच्यां न प्राप्ता।", setup: "स्वामिन् प्रथमं मूल्यस्य सञ्चिकां योजयतु।", type: "सामग्रीं लिखतु", hear: "श्रोतुं न शक्तम्। लिखित्वा पृच्छतु।" },
sat: { hello: "ᱡᱚᱦᱟᱨ! ᱪᱮᱫ ᱫᱚᱨᱠᱟᱨ?", total: "ᱡᱚᱛᱚ", ask: "ᱯᱟᱨᱪᱤ ᱚᱰᱚᱠᱟᱹᱧ? ᱦᱚᱸ ᱥᱮ ᱵᱟᱝ᱾", done: "ᱥᱟᱨᱦᱟᱣ! ᱯᱟᱨᱪᱤ ᱦᱟᱛᱟᱣ ᱢᱮ᱾", no: "ᱴᱷᱤᱠ ᱜᱮᱭᱟ, ᱵᱟᱹᱛᱤᱞ ᱮᱱᱟ᱾", unclear: "ᱱᱚᱣᱟ ᱵᱟᱝ ᱵᱩᱡᱷᱟᱹᱣ ᱞᱮᱱᱟ:", none: "ᱱᱚᱣᱟ ᱥᱟᱢᱟᱱ ᱛᱟᱹᱞᱠᱟᱹ ᱨᱮ ᱵᱟᱝ ᱧᱟᱢ ᱞᱮᱱᱟ᱾", setup: "ᱢᱟᱹᱞᱤᱠ ᱢᱟᱲᱟᱝ ᱫᱟᱢ ᱨᱮᱭᱟᱜ ᱯᱷᱟᱭᱤᱞ ᱥᱮᱞᱮᱫ ᱢᱮ᱾", type: "ᱥᱟᱢᱟᱱ ᱚᱞ ᱢᱮ", hear: "ᱵᱟᱝ ᱟᱸᱡᱚᱢ ᱞᱮᱱᱟ᱾ ᱚᱞ ᱠᱟᱛᱮ ᱠᱩᱞᱤ ᱢᱮ᱾" },
ur: { hello: "नमस्ते! کیا ضرورت ہے؟", total: "کل", ask: "رسید نکالوں؟ ہاں یا نہیں۔", done: "شکریہ! رسید لے لیں۔", no: "ٹھیک ہے، منسوخ کر دیا گیا۔", unclear: "یہ سمجھ نہیں آیا:", none: "یہ سامان فہرست میں نہیں ملا۔", setup: "مالک پہلے قیمت کی فائل شامل کریں۔", type: "سامان لکھیں", hear: "سن نہیں سکا۔ لکھ کر پوچھیں۔" },
mni: { hello: "ꯈꯨꯔꯨꯝꯖꯔꯤ! ꯀꯔꯤ ꯃꯊꯧ ꯇꯥꯕꯒꯦ?", total: "ꯑꯄꯨꯟꯕ", ask: "ꯆꯤꯠ ꯄꯨꯊꯣꯛꯀꯗ꯭ꯔꯥ? ꯍꯣꯌ ꯅꯠꯇ꯭ꯔꯒ ꯅꯠꯇꯦ꯫", done: "ꯊꯦꯡꯀ꯭ꯌꯨ! ꯆꯤꯠ ꯂꯧꯕꯤꯌꯨ꯫", no: "ꯐꯔꯦ, ꯀꯛꯊꯠꯈ꯭ꯔꯦ꯫", unclear: "ꯃꯁꯤ ꯈꯪꯕ ꯉꯝꯈꯤꯗꯦ:", none: "ꯄꯣꯠꯂꯝ ꯑꯁꯤ ꯂꯤꯁ꯭ꯠꯇ ꯐꯪꯗꯦ꯫", setup: "ꯃꯄꯨꯅ ꯑꯍꯥꯟꯕꯗ ꯃꯃꯥꯡꯒꯤ ꯐꯥꯏꯜ ꯍꯥꯞꯆꯤꯟꯒꯗꯕꯅꯤ꯫", type: "ꯄꯣꯠꯂꯝ ꯏꯕꯤꯌꯨ", hear: "ꯇꯥꯕ ꯉꯝꯈꯤꯗꯦ꯫ ꯏꯔꯒ ꯍꯪꯎ꯫" },
ks: { hello: "نَمَسکار! کیا چھُ پَکار؟", total: "کُل", ask: "رسید کَڈٕ؟ اَو یا نہ۔", done: "شُکرِیہ! رسید نِو۔", no: "ٹھیک چھُ، رَد کَرنہٕ آو۔", unclear: "یہِ آو نہٕ سَمٕج:", none: "یہِ سامان لِسٹَس مَنٛز آو نہٕ مِلان۔", setup: "مالِک گۄڈٕ ریٹٕچ فٲیِل جَمَع کٔرِو۔", type: "سامان لِکھِو", hear: "آو نہٕ بوزنہٕ۔ لِکھِتھ پٔرٛژھِو۔" },
te: { hello: "నమస్కారం! ఏమి కావాలి?", total: "మొత్తం", ask: "రశీదు ఇవ్వాలా? అవును లేదా కాదు.", done: "ధన్యవాదాలు! రశీదు తీసుకోండి.", no: "సరే, రద్దు చేయబడింది.", unclear: "ఇది అర్థం కాలేదు:", none: "ఈ వస్తువు జాబితాలో దొరకలేదు.", setup: "యజమాని ముందుగా ధరల ఫైల్‌ను జోడించాలి.", type: "వస్తువును రాయండి", hear: "వినబడలేదు. రాసి అడగండి." },
ml: { hello: "നമസ്കാരം! എന്താണ് വേണ്ടത്?", total: "ആകെ", ask: "ബില്ല് എടുക്കണോ? അതെ അല്ലെങ്കിൽ അല്ല.", done: "നന്ദി! ബില്ല് എടുക്കുക.", no: "ശരി, റദ്ദാക്കി.", unclear: "ഇത് മനസ്സിലായില്ല:", none: "ഈ സാധനം ലിസ്റ്റിൽ കണ്ടെത്തിയില്ല.", setup: "ഉടമ ആദ്യം വിലയുടെ ഫയൽ ചേർക്കുക.", type: "സാധനം എഴുതുക", hear: "കേട്ടില്ല. എഴുതി ചോദിക്കുക." },
kn: { hello: "ನಮಸ್ಕಾರ! ಏನು ಬೇಕು?", total: "ಒಟ್ಟು", ask: "ರಸೀದಿ ತೆಗೆಯಲೇ? ಹೌದು ಅಥವಾ ಇಲ್ಲ.", done: "ಧನ್ಯವಾದಗಳು! ರಸೀದಿ ತೆಗೆದುಕೊಳ್ಳಿ.", no: "ಸರಿ, ರದ್ದು ಮಾಡಲಾಗಿದೆ.", unclear: "ಇದು ಅರ್ಥವಾಗಲಿಲ್ಲ:", none: "ಈ ವಸ್ತು ಪಟ್ಟಿಯಲ್ಲಿ ಕಂಡುಬಂದಿಲ್ಲ.", setup: "ಮಾಲೀಕರು ಮೊದಲು ಬೆಲೆಯ ಫೈಲ್ ಸೇರಿಸಬೇಕು.", type: "ವಸ್ತು ಬರೆಯಿರಿ", hear: "ಕೇಳಿಸಲಿಲ್ಲ. ಬರೆದು ಕೇಳಿ." },
brx: { hello: "खुलुमबाय! मा नांगौ?", total: "गासै", ask: "बिल दिहुनगौ? औ एबा नङा।", done: "गोजोन्थों! बिलखौ ला।", no: "जाबाय, दानखबाय।", unclear: "बेखौ बुजियाखै:", none: "बे मुवाया फारिलाइयाव मोनाखै।", setup: "मालिकआ सिगां बेसेननि फाइलखौ दाजाब।", type: "मुवा लिर", hear: "खोनायाखै। लिरनानै सों।" },
ta: { hello: "வணக்கம்! என்ன வேண்டும்?", total: "மொத்தம்", ask: "பில்லை எடுக்கட்டுமா? ஆம் அல்லது இல்லை.", done: "நன்றி! பில்லை எடுத்துக் கொள்ளுங்கள்.", no: "சரி, ரத்து செய்யப்பட்டது.", unclear: "இதைப் புரிந்து கொள்ள முடியவில்லை:", none: "இந்த பொருள் பட்டியலில் கிடைக்கவில்லை.", setup: "உரிமையாளர் முதலில் விலைக் கோப்பைச் சேர்க்கவும்.", type: "பொருட்களை எழுதுங்கள்", hear: "கேட்க முடியவில்லை. எழுத்து மூலம் கேளுங்கள்." },
sd: { hello: "नमस्ते! छा खपे?", total: "कुल", ask: "बिल कढ्यां? हा या न।", done: "मेहरबानी! बिल वठो।", no: "ठीक आहे, रद्द कयो वियो।", unclear: "ही समझ में न आयो:", none: "ही सामान लिस्ट में न मिलियो।", setup: "मालिक पहरीं कीमत जी फ़ाइल जोड़ियो।", type: "सामान लिखो", hear: "बुधण में न आयो। लिखी पुछो।" },
as: { hello: "নমস্কাৰ! কি লাগিব?", total: "মুঠ", ask: "ৰচিদ উলিয়াম নেকি? হয় নে নহয়।", done: "ধন্যবাদ! ৰচিদ লওক।", no: "ঠিক আছে, বাতিল কৰা হ'ল।", unclear: "এইটো বুজি পোৱা নগ'ল:", none: "এই সামগ্ৰী তালিকাখনত পোৱা নগ'ল।", setup: "মালিকে প্ৰথমে মূল্যৰ ফাইলটো যোগ কৰক।", type: "সামগ্ৰী লিখক", hear: "শুনিবলৈ পোৱা নগ'ল। লিখি সোধক।" },
ne: { hello: "नमस्ते! के चाहिन्छ?", total: "जम्मा", ask: "बिल निकाल्नुहोस्? हो वा होइन।", done: "धन्यवाद! बिल लिनुहोस्।", no: "ठीक छ, रद्द गरियो।", unclear: "यो बुझिएन:", none: "यो सामान सूचीमा भेटिएन।", setup: "मालिकले पहिले मूल्यको फाइल थप्नुहोस्।", type: "सामान लेख्नुहोस्", hear: "सुन्न सकिएन। लेखेर सोध्नुहोस्।" },
pa: { hello: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਕੀ ਚਾਹੀਦਾ ਹੈ?", total: "ਕੁੱਲ", ask: "ਪਰਚੀ ਕੱਢਾਂ? ਹਾਂ ਜਾਂ ਨਾਂਹ।", done: "ਧੰਨਵਾਦ! ਪਰਚੀ ਲਵੋ।", no: "ਠੀਕ ਹੈ, ਰੱਦ ਕਰ ਦਿੱਤਾ ਗਿਆ।", unclear: "ਇਹ ਸਮਝ ਨਹੀਂ ਆਇਆ:", none: "ਇਹ ਸਮਾਨ ਸੂਚੀ ਵਿੱਚ ਨਹੀਂ ਮਿਲਿਆ।", setup: "ਮਾਲਕ ਪਹਿਲਾਂ ਕੀਮਤ ਦੀ ਫਾਈਲ ਜੋੜੋ।", type: "ਸਮਾਨ ਲਿਖੋ", hear: "ਸੁਣ ਨਹੀਂ ਪਿਆ। ਲਿਖ ਕੇ ਪੁੱਛੋ।" },
mai: { hello: "नमस्ते! की चाही?", total: "कुल", ask: "बिल निकालू? हँ वा नहि।", done: "धन्यवाद! बिल लिअ।", no: "ठीक अछि, रद्द कएल गेल।", unclear: "ई बुझल नहि आयल:", none: "ई सामान सूची मे नहि भेटल।", setup: "मालिक पहिने भावक फाइल जोड़ू।", type: "सामान लिखू", hear: "सुनि नहि सकलहुँ। लिखि कऽ पुछू।" },
doi: { hello: "नमस्ते! केह् चाहीदा ऐ?", total: "कुल", ask: "बिल कड्डना ऐ? हां जां नेईं।", done: "धन्यवाद! बिल लेओ।", no: "ठीक ऐ, रद्द करी दित्ता।", unclear: "एह् समझ नेईं आया:", none: "एह् सामान सूची च नेईं लब्भा।", setup: "मालिक पैह्ले भाव दी फाइल जोड़ो।", type: "सामान लिखो", hear: "सुन नेईं पाया। लिखीियै पुच्छो।" },
bn: { hello: "নমস্কার! কী চাই?", total: "মোট", ask: "বিল তৈরি করব? হ্যাঁ বা না।", done: "ধন্যবাদ! বিল নিন।", no: "ঠিক আছে, বাতিল করা হলো।", unclear: "এটি বুঝতে পারিনি:", none: "এই পণ্যটি তালিকায় পাওয়া যায়নি।", setup: "মালিক আগে দামের ফাইলটি যোগ করুন।", type: "পণ্য লিখুন", hear: "শুনতে পাইনি। লিখে জিজ্ঞাসা করুন।" },
or: { hello: "ନମସ୍କାର! କଣ ଦରକାର?", total: "ମୋଟ", ask: "ଚିଠି ବାହାର କରିବି କି? ହଁ କିମ୍ବା ନା।", done: "ଧନ୍ୟବାଦ! ଚିଠି ନିଅନ୍ତୁ।", no: "ଠିକ୍ ଅଛି, ବାତିଲ୍ କରାଗଲା।", unclear: "ଏହା ବୁଝିପାରିଲା ନାହିଁ:", none: "ଏହି ସାମଗ୍ରୀ ତାଲିକାରେ ମିଳିଲା ନାହିଁ।", setup: "ମାଲିକ ପ୍ରଥମେ ମୂଲ୍ୟ ଫାଇଲ୍ ଯୋଡ଼ନ୍ତୁ।", type: "ସାମଗ୍ରୀ ଲେଖନ୍ତୁ", hear: "ଶୁଣିପାରିଲି ନାହିଁ। ଲେଖି ପଚାରନ୍ତୁ।" },
kok: { hello: "नमस्कार! कितें जाय?", total: "एकूण", ask: "बिल काडूं? हय वा ना.", done: "देव बरें करूं! बिल घेयात.", no: "बरें, रद्द केलां.", unclear: "हें समजूंक ना:", none: "हें सामान वळेरेंत मेळूंक ना.", setup: "मालकान पयलीं दराची फायल जोडची.", type: "सामान बरय", hear: "आयकूंक ना. बरोवन विचारा." },
gu: { hello: "નમસ્તે! શું જોઈએ છે?", total: "કુલ", ask: "ચિઠ્ઠી કાઢું? હા કે ના.", done: "આભાર! ચિઠ્ઠી લો.", no: "ઠીક છે, રદ કર્યું.", unclear: "આ સમજાયું નથી:", none: "આ સામાન યાદીમાં મળ્યો નથી.", setup: "માલિક પહેલા ભાવની ફાઇલ જોડે.", type: "સામાન લખો", hear: "સાંભળી શક્યો નથી. લખીને પૂછો." }
  };
  const lang = W[localStorage.getItem("tazvera_dukaan_lang")] ? localStorage.getItem("tazvera_dukaan_lang") : "hi";
  const T = W[lang];
  const rupees = function (p) { return "₹" + (p / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 }); };
  const goods = function () { try { return JSON.parse(localStorage.getItem("tazvera_dukaan_goods")) || []; } catch (e) { return []; } };
  let cart = new Map(), waiting = false, idle = 0;
  /* The man speaks only with a voice known to be a man's; otherwise the words stay on screen. */
  function say(text) {
    $("say").textContent = text;
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const want = lang === "en" ? "en" : lang;
    const voice = speechSynthesis.getVoices().find(function (v) { return v.lang.indexOf(want) === 0 && /\bmale\b|hemant|madhur|david|mark|ravi|prabhat/i.test(v.name); });
    if (!voice) return;
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice; u.lang = voice.lang;
    u.onstart = function () { window.speaking = true; };
    u.onend = u.onerror = function () { window.speaking = false; };
    speechSynthesis.speak(u);
  }
  function reset() { cart = new Map(); waiting = false; clearTimeout(idle); }
  function lines() {
    return Array.from(cart.values()).map(function (x) { return { name: x.g.name, qty: x.n / 1000 + " " + x.g.unit, paise: Math.round(x.g.paise * x.n / 1000) }; });
  }
  function print() {
    const slip = $("slip"), table = document.createElement("table"), rows = lines();
    const total = rows.reduce(function (s, r) { return s + r.paise; }, 0);
    slip.textContent = new Date().toLocaleString(lang + "-IN");
    rows.concat({ name: T.total, qty: "", paise: total }).forEach(function (r) {
      const tr = table.insertRow();
      [r.name, r.qty, rupees(r.paise)].forEach(function (v) { tr.insertCell().textContent = v; });
    });
    slip.appendChild(table);
    window.print();
    window.dayBook.note(Array.from(cart.values()).map(function (x) {
      return { name: x.g.name, qty: x.n / 1000, unit: x.g.unit, paise: Math.round(x.g.paise * x.n / 1000) };
    }));
  }
  function hear(message) {
    const list = goods(), text = message.trim().toLowerCase().replace(/[.!।]/g, "");
    if (!text) return;
    if (!list.length) { say(T.setup); return; }
    clearTimeout(idle);
    /* a customer who walks away must not leave an order for the next one */
    idle = setTimeout(function () { reset(); $("say").textContent = T.hello; }, 60000);
    if (waiting && /^(हाँ|हां|हा|हो|yes|ठीक|निकालो|काढा)( |$)/.test(text)) { print(); reset(); say(T.done); return; }
    if (waiting && /^(नहीं|नही|नाही|no|cancel|रद्द)( |$)/.test(text)) { reset(); say(T.no); return; }
    const r = window.understand(message, list);
    if (r.ask) { say(r.items.length ? r.items.map(function (g) { return g.name + " " + rupees(g.paise) + " / " + g.unit; }).join(", ") : T.none); return; }
    r.add.forEach(function (x) {
      const old = cart.get(x[0].name);
      cart.set(x[0].name, { g: x[0], n: (old ? old.n : 0) + Math.round(x[1] * 1000) });
    });
    const bad = r.unclear.length ? T.unclear + " " + r.unclear.join(", ") + ". " : "";
    if (!cart.size) { say(bad || T.none); return; }
    waiting = true;
    const rows = lines();
    say(bad + rows.map(function (x) { return x.qty + " " + x.name; }).join(", ") + "। " + T.total + " " + rupees(rows.reduce(function (s, x) { return s + x.paise; }, 0)) + "। " + T.ask);
  }
  $("q").placeholder = T.type;
  $("say").textContent = T.hello;
  $("f").addEventListener("submit", function (e) { e.preventDefault(); hear($("q").value); $("q").value = ""; });
  const Hear = window.SpeechRecognition || window.webkitSpeechRecognition;
  /* With a microphone the customer only sees the man and the mic button; without one, a box to type in. */
  function fit(has) { $("mic").hidden = !has; $("q").hidden = $("send").hidden = has; $("f").style.justifyContent = "center"; }
  fit(false);
  if (Hear && navigator.mediaDevices) navigator.mediaDevices.enumerateDevices().then(function (list) {
    fit(list.some(function (d) { return d.kind === "audioinput"; }));
  }).catch(function () {});
  $("mic").addEventListener("click", function () {
    const r = new Hear();
    if (window.speechSynthesis) speechSynthesis.cancel();
    window.speaking = false;
    r.lang = lang + "-IN";
    r.onstart = function () { $("mic").classList.add("on"); };
    r.onend = function () { $("mic").classList.remove("on"); };
    r.onerror = function () { say(T.hear); };
    r.onresult = function (e) { hear(e.results[0][0].transcript); };
    r.start();
  });
})();
