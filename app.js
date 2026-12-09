/* Umiejętności człowieka a wyniki AI: logika strony. Dane są w dane.js. */
(function () {
"use strict";

/* ---------- teksty PL / EN ---------- */
const T = {
  pl: {
    tytul: "Umiejętności człowieka a wyniki AI w badaniach",
    lead: "Każda umiejętność człowieka to punkt na sferze. Przerywana sfera to najlepszy wynik człowieka (1). Znak przy każdej umiejętności pokazuje, co wiadomo o wyniku AI w badaniach: dokładną wartość, przedział albo tylko stronę sfery, po której leży wynik.",
    sferaH: "Sfera umiejętności", fail: "Widok 3D nie załadował się w tej przeglądarce. Wszystkie wyniki i źródła są na liście poniżej.",
    obrot: "Obrót", szare: "Wszystkie etykiety", reset: "Widok ogólny",
    listaH: "W porównaniu z najlepszymi wynikami człowieka",
    listaSub: "Te badania podają najlepszy wynik osiągnięty przez człowieka, więc strzałka pokazuje dokładną odległość. Przy każdym wpisie znajdziesz oba wyniki, sposób obliczenia i źródła. Kliknij wpis, a sfera obróci się do tej umiejętności.",
    posH: "W porównaniu z typowymi wynikami człowieka lub ekspertów",
    posSub: "Te badania nie podają najlepszego wyniku człowieka. Pokazujemy przedział, jeśli da się go wyliczyć z liczb w badaniu, a w pozostałych przypadkach mgłę po właściwej stronie sfery.",
    niezwH: "Niezweryfikowane: ogłoszone, jeszcze bez recenzji",
    niezwSub: "Wyniki potencjalnie bardzo znaczące, ale jeszcze niesprawdzone przez recenzentów. Pokazujemy je w osobnym kolorze.",
    szareH: "Szare: badania, w których brak wyniku człowieka",
    szareSub: "Te badania mierzyły tylko systemy AI, więc nie ma wyniku człowieka do porównania.",
    metodaH: "Jak czytać sferę",
    zglosH: "Zaproponuj umiejętność lub wynik",
    obliczenie: "Obliczenie", ludzie: "Wynik człowieka", porownanie: "Porównanie z",
    najnowszy: "najnowszy", wczesniej: "wcześniej", inny: "inny pomiar",
    ok: "zweryfikowane", czesc: "częściowo zweryfikowane", lean: "sprawdzone w Lean, bez recenzji",
    szczegoly: "Szczegóły i źródła ↓", zamknij: "Zamknij",
    znak: { strzalka: "pełna strzałka", przedzial: "przedział", poza: "mgła poza sferą", wewnatrz: "mgła wewnątrz sfery", powierzchnia: "mgła na powierzchni sfery", szary: "szary punkt", niezw: "mgła niezweryfikowana" },
    wart: { poza: "powyżej najlepszego wyniku człowieka", wewnatrz: "poniżej wyniku człowieka w badaniu", powierzchnia: "powyżej wyniku człowieka w badaniu", szary: "brak wyniku człowieka", niezw: "niezweryfikowane" },
    opis: {
      przedzial: "Wynik AI względem najlepszego wyniku człowieka leży w tym przedziale. Dolna granica = wynik AI ÷ 100% testu, górna = wynik AI ÷ wynik grupy z badania.",
      poza: "Wynik AI wyższy niż najlepszy wynik człowieka; badanie nie podaje liczby.",
      wewnatrz: "Wynik AI niższy niż wynik człowieka w badaniu, więc też niższy niż najlepszy wynik człowieka; badanie nie podaje liczby.",
      powierzchnia: "Wynik AI wyższy niż wynik człowieka w badaniu. Badanie nie mówi, czy wyższy niż najlepszy wynik człowieka, więc mgła leży po obu stronach sfery.",
      szary: "W badaniu brak wyniku człowieka.",
      niezw: "Ogłoszone wyniki, jeszcze bez recenzji. Jeśli się potwierdzą, oznaczają wynik wyższy niż dotychczasowy najlepszy wynik człowieka w tych problemach; dlatego mgła leży poza sferą, w osobnym kolorze."
    },
    leg: [
      ["sfera", "Przerywana sfera = 1 = najlepszy wynik człowieka", "wynik osób lub zespołów, które najlepiej opanowały daną umiejętność"],
      ["strzalka", "Pełna strzałka: dokładna wartość", "długość = wynik AI ÷ najlepszy wynik człowieka w tym samym badaniu"],
      ["starszy", "Znacznik i jaśniejszy odcinek", "wcześniejszy, niższy wynik i przyrost od niego"],
      ["przedzial", "Przedział", "test w %, porównanie z typowym wynikiem człowieka lub ekspertów; wartość leży między granicami"],
      ["poza", "Mgła poza sferą", "wynik AI wyższy niż najlepszy wynik człowieka, bez liczby"],
      ["wewnatrz", "Mgła wewnątrz sfery", "wynik AI niższy niż wynik człowieka w badaniu, bez liczby"],
      ["powierzchnia", "Mgła na powierzchni sfery", "wynik AI wyższy niż typowy wynik człowieka lub ekspertów; nie wiadomo, czy wyższy niż najlepszy"],
      ["szary", "Szary punkt", "w badaniu brak wyniku człowieka"],
      ["niezw", "Fioletowa mgła: niezweryfikowane", "ogłoszone wyniki, potencjalnie znaczące, jeszcze bez recenzji"]
    ],
    pasmaH: [["ponad", "wynik AI wyższy niż najlepszy wynik człowieka"], ["zawod", "wynik AI co najmniej na poziomie wyniku człowieka w badaniu, bez dowodu, że wyższy niż najlepszy"], ["ponizej", "wynik AI niższy niż wynik człowieka w badaniu"]],
    statA: "umiejętności z badaniami i źródłami", statB: "w porównaniu z najlepszym wynikiem człowieka", statC: "z przedziałem lub mgłą", statD: "brak wyniku człowieka", statE: "niezweryfikowane",
    metoda: [
      ["Skala", "Wartość 1 to najlepszy wynik człowieka w danej umiejętności, czyli wynik osób lub zespołów, które opanowały ją najlepiej, np. zwycięzców olimpiad czy rekordzistów. Długość pełnej strzałki to wynik AI podzielony przez najlepszy wynik człowieka w tym samym badaniu."],
      ["Przedział", "Gdy test podaje wynik w procentach, a badanie porównuje AI z typowymi wynikami człowieka lub ekspertów, najlepszy wynik człowieka mieści się między średnią tej grupy a 100%. Stąd dwie granice: wynik AI ÷ 100% oraz wynik AI ÷ wynik grupy. Przykład dla emocji: 81 ÷ 100 = 0,81 i 81 ÷ 56 = 1,45."],
      ["Mgła", "Mgłę pokazujemy, gdy badanie nie podaje liczby. Pokazuje tylko, czy wynik AI jest powyżej, czy poniżej najlepszego wyniku człowieka. Jej długość i jasność nie są pomiarem."],
      ["Mgła na powierzchni", "Wynik AI jest wyższy niż typowy wynik człowieka lub ekspertów, ale nikt nie porównał go z najlepszym. Może leżeć po obu stronach sfery, więc mgła przechodzi przez jej powierzchnię."],
      ["Niezweryfikowane", "Fiolet oznacza wyniki ogłoszone, ale jeszcze bez recenzji, np. nowe dowody matematyczne. Pokazujemy je, bo mogą być bardzo ważne, ale osobno od wyników sprawdzonych. Po recenzji kolor się zmieni."],
      ["Kilka wyników", "Pełna strzałka pokazuje najnowsze badanie. Wcześniejszy, niższy wynik to cienki znacznik, a jaśniejszy odcinek pokazuje przyrost od niego. Wcześniejszy, wyższy wynik to blade przedłużenie strzałki."],
      ["Czego tu nie ma", "Położenie punktów na sferze i podział na grupy to decyzja graficzna, a nie dane. Umiejętności człowieka jest znacznie więcej niż pokazane tutaj. „Zweryfikowane” znaczy, że liczbę sprawdzono w źródle pierwotnym, a „częściowo”, że potwierdza ją tylko część źródeł."]
    ],
    zglos: [
      ["Jak to działa", "Każdy może zaproponować nową umiejętność albo nowszy wynik. Wymagany jest link do badania, które podaje wynik AI i wynik człowieka. Propozycja trafia do kolejki i pojawia się na stronie dopiero po sprawdzeniu źródła przez moderatora."],
      ["Co jest potrzebne", "Nazwa umiejętności, wynik AI, z jakim wynikiem człowieka go porównano (najlepszy, ekspertów, typowy, brak), wynik człowieka, data badania i link do źródła. Propozycje bez źródła są odrzucane."]
    ],
    zglosBtn: "Otwórz formularz zgłoszenia", zglosBrak: "Formularz zgłoszeń będzie dostępny wkrótce.",
    blad: "Błąd na stronie? Zgłoś go tutaj",
    stopka: d => [`Stan danych: ${d}. Strona pokazuje tylko liczby podparte badaniami; każda ma źródło.`, "Położenie punktów na sferze i grupy umiejętności to decyzja graficzna, nie dane. Strona nie używa ciasteczek ani nie zapisuje niczego w przeglądarce; liczbę odwiedzin zlicza GoatCounter, bez ciasteczek. Grafika 3D: three.js (licencja MIT)."],
    mies: ["sty","lut","mar","kwi","maj","cze","lip","sie","wrz","paź","lis","gru"]
  },
  en: {
    tytul: "Human skills vs AI results in studies",
    lead: "Each human skill is a point on a sphere. The dashed sphere is the best human result (1). The mark at each skill shows what is known about the AI result in studies: an exact value, an interval, or only the side of the sphere the result lies on.",
    sferaH: "Skill sphere", fail: "The 3D view could not load in this browser. Every result and source is in the list below.",
    obrot: "Rotate", szare: "All labels", reset: "Overview",
    listaH: "Compared with the best human results",
    listaSub: "These studies report the best result achieved by humans, so the arrow shows the exact distance. Each entry lists both results, the calculation and sources. Click an entry to turn the sphere to that skill.",
    posH: "Compared with typical human or expert results",
    posSub: "These studies do not report the best human result. We show an interval where the study's numbers allow one, and otherwise a haze on the correct side of the sphere.",
    niezwH: "Unverified: announced, not yet peer-reviewed",
    niezwSub: "Potentially very significant results that reviewers have not yet checked. We show them in a separate colour.",
    szareH: "Grey: studies with no human result",
    szareSub: "These studies measured AI systems only, so there is no human result to compare with.",
    metodaH: "How to read the sphere",
    zglosH: "Suggest a skill or a result",
    obliczenie: "Calculation", ludzie: "Human result", porownanie: "Compared with",
    najnowszy: "newest", wczesniej: "earlier", inny: "other measure",
    ok: "verified", czesc: "partly verified", lean: "checked in Lean, not peer-reviewed",
    szczegoly: "Details and sources ↓", zamknij: "Close",
    znak: { strzalka: "solid arrow", przedzial: "interval", poza: "haze outside the sphere", wewnatrz: "haze inside the sphere", powierzchnia: "haze on the sphere's surface", szary: "grey point", niezw: "unverified haze" },
    wart: { poza: "above the best human result", wewnatrz: "below the human result in the study", powierzchnia: "above the human result in the study", szary: "no human result", niezw: "unverified" },
    opis: {
      przedzial: "The AI result relative to the best human result lies in this interval. Lower bound = AI result ÷ 100% of the test, upper bound = AI result ÷ the study group's result.",
      poza: "AI result higher than the best human result; the study gives no number.",
      wewnatrz: "AI result lower than the human result in the study, so also lower than the best human result; the study gives no number.",
      powierzchnia: "AI result higher than the human result in the study. The study does not say whether it is higher than the best human result, so the haze lies on both sides of the sphere.",
      szary: "The study has no human result.",
      niezw: "Announced results, not yet peer-reviewed. If confirmed, they mean a result higher than the previous best human result on these problems; hence the haze lies outside the sphere, in a separate colour."
    },
    leg: [
      ["sfera", "Dashed sphere = 1 = the best human result", "the result of the people or teams who have mastered the skill best"],
      ["strzalka", "Solid arrow: exact value", "length = AI result ÷ best human result in the same study"],
      ["starszy", "Marker and lighter segment", "an earlier, lower result and the gain since then"],
      ["przedzial", "Interval", "test scored in %, compared with a typical human or expert result; the value lies between the bounds"],
      ["poza", "Haze outside the sphere", "AI result higher than the best human result, no number"],
      ["wewnatrz", "Haze inside the sphere", "AI result lower than the human result in the study, no number"],
      ["powierzchnia", "Haze on the sphere's surface", "AI result higher than a typical human or expert result; unknown whether higher than the best"],
      ["szary", "Grey point", "the study has no human result"],
      ["niezw", "Violet haze: unverified", "announced results, potentially significant, not yet peer-reviewed"]
    ],
    pasmaH: [["ponad", "AI result higher than the best human result"], ["zawod", "AI result at least at the level of the human result in the study, with no evidence it is higher than the best"], ["ponizej", "AI result lower than the human result in the study"]],
    statA: "skills with studies and sources", statB: "compared with the best human result", statC: "with an interval or haze", statD: "no human result", statE: "unverified",
    metoda: [
      ["The scale", "The value 1 is the best human result at a skill: the result of the people or teams who have mastered it best, such as olympiad winners or record holders. The solid arrow's length is the AI result divided by the best human result in the same study."],
      ["Interval", "When a test is scored in percent and the study compares AI with typical human or expert results, the best human result lies between that group's average and 100%. Hence two bounds: AI result ÷ 100% and AI result ÷ the group's result. Example for emotions: 81 ÷ 100 = 0.81 and 81 ÷ 56 = 1.45."],
      ["Haze", "We show haze when a study gives no number. It shows only whether the AI result is above or below the best human result. Its length and brightness are not measurements."],
      ["Haze on the surface", "The AI result is higher than a typical human or expert result, but nobody compared it with the best. It may lie on either side of the sphere, so the haze crosses its surface."],
      ["Unverified", "Violet marks results that were announced but not yet peer-reviewed, such as new mathematical proofs. We show them because they may be very important, but apart from checked results. The colour will change after review."],
      ["Several results", "The solid arrow shows the newest study. An earlier, lower result is a thin marker, and the lighter segment shows the gain since then. An earlier, higher result is a faint extension of the arrow."],
      ["What is not here", "The positions of points on the sphere and the grouping are a design choice, not data. There are far more human skills than shown here. \"Verified\" means the number was checked in the primary source; \"partly\" means only some sources confirm it."]
    ],
    zglos: [
      ["How it works", "Anyone can suggest a new skill or a newer result. A link to a study reporting both the AI result and the human result is required. Suggestions go into a queue and appear on the page only after a moderator has checked the source."],
      ["What is needed", "Skill name, AI result, which human result it was compared with (best, expert, typical, none), the human result, study date and a source link. Suggestions without a source are rejected."]
    ],
    zglosBtn: "Open the suggestion form", zglosBrak: "The suggestion form will be available soon.",
    blad: "Found an error on the page? Report it",
    stopka: d => [`Data as of ${d}. The page shows only numbers backed by studies; each has a source.`, "Point positions on the sphere and skill groups are a design choice, not data. The page uses no cookies and stores nothing in your browser; visits are counted by GoatCounter, without cookies. 3D graphics: three.js (MIT licence)."],
    mies: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
  }
};

const qs = new URLSearchParams(location.search);
/* język: z adresu (?lang=en) albo z ustawień przeglądarki; nic nie jest zapisywane */
let lang = qs.get("lang") || ((navigator.language || "").toLowerCase().startsWith("pl") ? "pl" : "en");
if (!T[lang]) lang = "pl";

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const L = o => (o && typeof o === "object") ? (o[lang] || o.pl) : (o || "");
const num = w => lang === "pl" ? w.toFixed(2).replace(".", ",") : w.toFixed(2);
const dat = d => { const [y, m] = String(d).split("-"); return m ? `${T[lang].mies[+m - 1]} ${y}` : y; };
const colVar = { ponad: "--ponad", zawod: "--zawod", ponizej: "--ponizej", niezw: "--niezw" };
const cv = u => u.znak === "szary" ? "--szary" : colVar[u.pasmo];
const cssv = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const oblTxt = o => lang === "pl" ? o : o.replace(/(\d),(\d)/g, "$1.$2");

const U = UMIEJETNOSCI;
U.forEach((u, i) => {
  u.i = i;
  const nowy = u.wyniki.find(r => r.rola === "najnowszy" && typeof r.w === "number");
  if (nowy) {
    u.znak = "strzalka"; u.nowy = nowy;
    u.stare = u.wyniki.filter(r => r.rola === "wczesniej" && typeof r.w === "number");
  } else Object.assign(u, ZNAKI[u.id] || { znak: "szary" });
  if (!u.krotka) u.krotka = u.nazwa;
});
const strz = U.filter(u => u.znak === "strzalka");
const posr = U.filter(u => u.znak !== "strzalka" && u.znak !== "szary" && u.znak !== "niezw");
const niezw = U.filter(u => u.znak === "niezw");
const szare = U.filter(u => u.znak === "szary");
function wartosc(u) {
  if (u.znak === "strzalka") return num(u.nowy.w);
  if (u.znak === "przedzial") return `${num(u.lo)}–${num(u.hi)}`;
  return T[lang].wart[u.znak];
}

/* ---------- małe ikony znaków (legenda, lista) ---------- */
function glyph(k, col) {
  const c = col || cssv("--zawod"), m = cssv("--mute"), id = "gl" + Math.random().toString(36).slice(2, 8);
  const g = st => `<defs><linearGradient id="${id}">${st.map(([o, p]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${p}"/>`).join("")}</linearGradient></defs>`;
  const sph = `<line x1="44" y1="0" x2="44" y2="20" stroke="${m}" stroke-dasharray="3 3"/>`;
  const W = `<svg width="70" height="20" aria-hidden="true">`;
  switch (k) {
    case "sfera": return W + sph + "</svg>";
    case "strzalka": return W + `<line x1="2" y1="10" x2="54" y2="10" stroke="${c}" stroke-width="3"/><path d="M66 10L54 4L54 16Z" fill="${c}"/></svg>`;
    case "starszy": { const l = cssv("--lite"); return W + `<line x1="2" y1="10" x2="26" y2="10" stroke="${c}" stroke-width="3"/><line x1="26" y1="10" x2="54" y2="10" stroke="${l}" stroke-width="4"/><line x1="26" y1="3" x2="26" y2="17" stroke="${cssv("--ink")}" stroke-width="2"/><path d="M66 10L54 4L54 16Z" fill="${l}"/></svg>`; }
    case "przedzial": return W + g([[0, .95], [1, .15]]) + `<line x1="2" y1="10" x2="22" y2="10" stroke="${c}" stroke-width="2.5"/><line x1="22" y1="3" x2="22" y2="17" stroke="${c}" stroke-width="2"/><rect x="22" y="4" width="44" height="12" fill="url(#${id})"/>${sph}</svg>`;
    case "niezw":
    case "poza": return W + g([[0, .8], [1, 0]]) + `<line x1="2" y1="10" x2="44" y2="10" stroke="${c}" stroke-width="1.5" stroke-dasharray="2 4"/><rect x="44" y="4" width="26" height="12" fill="url(#${id})"/>${sph}</svg>`;
    case "wewnatrz": return W + g([[0, 0], [.5, .55], [.9, .55], [1, 0]]) + `<rect x="2" y="4" width="42" height="12" fill="url(#${id})"/>${sph}</svg>`;
    case "powierzchnia": return W + g([[0, 0], [.5, .75], [1, 0]]) + `<line x1="2" y1="10" x2="22" y2="10" stroke="${c}" stroke-width="1.5" stroke-dasharray="2 4"/><rect x="22" y="4" width="46" height="12" fill="url(#${id})"/>${sph}</svg>`;
    default: return W + `<circle cx="44" cy="10" r="6" fill="${cssv("--szary")}"/></svg>`;
  }
}
const legCol = { niezw: "--niezw", strzalka: "--ponad", starszy: "--ponizej", przedzial: "--zawod", poza: "--ponad", wewnatrz: "--ponizej", powierzchnia: "--zawod" };

/* ---------- treści HTML ---------- */
function srcLinks(keys) {
  return keys.map(k => ZRODLA[k] ? `<a href="${esc(ZRODLA[k].u)}" rel="noopener" target="_blank">${esc(ZRODLA[k].t)}</a>` : "").join("<br>");
}
function stTag(s) { return `<span class="st ${s === "ok" ? "ok" : s === "lean" ? "lean" : ""}">${T[lang][s] || s}</span>`; }

function renderTexts() {
  const t = T[lang];
  document.documentElement.lang = lang;
  document.title = lang === "pl" ? "Umiejętności człowieka a wyniki AI" : "Human skills vs AI results";
  document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t[el.dataset.t]; });
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));

  $("#legend").innerHTML = t.leg.map(([k, b, s]) => `<div class="it">${glyph(k, legCol[k] && cssv(legCol[k]))}<div><b>${esc(b)}</b><small>${esc(s)}</small></div></div>`).join("") +
    `<div class="bands">${t.pasmaH.map(([k, s]) => `<div><span class="sw" style="background:var(${colVar[k]})"></span><b>${esc(L(PASMA[k]))}</b> <small>${esc(s)}</small></div>`).join("")}</div>
    <div class="stat"><span class="n" style="color:var(--acc)">${U.length}</span><span>${esc(t.statA)}</span>
     <span class="n" style="color:var(--ponad)">${strz.length}</span><span>${esc(t.statB)}</span>
     <span class="n" style="color:var(--zawod)">${posr.length}</span><span>${esc(t.statC)}</span>
     <span class="n" style="color:var(--szary)">${szare.length}</span><span>${esc(t.statD)}</span>
     <span class="n" style="color:var(--niezw)">${niezw.length}</span><span>${esc(t.statE)}</span></div>`;

  const resRow = (r, showW) => `<div class="res">
      <div class="d">${esc(dat(r.data))}<br><span class="tag">${esc(t[r.rola] || "")}</span></div>
      <div>${showW && typeof r.w === "number" ? `<span class="w">${num(r.w)}</span> · ` : ""}${esc(L(r.ai))}${stTag(r.status)}
        ${r.ludzie ? `<div class="h">${esc(t.ludzie)}: ${esc(L(r.ludzie))}</div>` : ""}
        ${r.obl ? `<div class="calc">${esc(t.obliczenie)}: ${esc(oblTxt(r.obl))}</div>` : ""}
        <div class="src">${srcLinks(r.src)}</div></div></div>`;
  const head = u => `<button type="button" class="ent-h" data-i="${u.i}">${glyph(u.znak, cssv(cv(u)))}<h4>${esc(L(u.nazwa))}</h4>
        <span class="v${u.znak === "strzalka" || u.znak === "przedzial" ? "" : " vs"}" style="color:var(${cv(u)})">${esc(wartosc(u))}</span>
        ${u.znak === "szary" ? "" : `<span class="badge" style="background:var(${cv(u)})">${esc(L(PASMA[u.pasmo]))}</span>`}</button>`;

  $("#lista").innerHTML = strz.map(u => `<article class="ent" id="u-${u.id}" data-i="${u.i}">${head(u)}
      <p class="why">${esc(L(u.dlaczego))}</p>
      ${u.wyniki.map(r => resRow(r, true)).join("")}
      ${u.uwaga ? `<p class="note">${esc(L(u.uwaga))}</p>` : ""}</article>`).join("");

  const other = u => `<article class="ent ${u.znak === "szary" ? "g" : ""}" id="u-${u.id}" data-i="${u.i}">${head(u)}
      <p class="why"><span class="tag">${esc(t.znak[u.znak])}</span> · ${esc(t.opis[u.znak])}${u.grupa ? ` ${esc(t.porownanie)}: ${esc(L(u.grupa))}.` : ""}</p>
      ${u.obl ? `<p class="calc">${esc(t.obliczenie)}: ${esc(oblTxt(u.obl))}</p>` : ""}
      ${u.wyniki.map(r => resRow(r, false)).join("")}
      ${u.przypis ? `<p class="note">${esc(L(u.przypis))}</p>` : ""}</article>`;
  $("#posrednie").innerHTML = posr.map(other).join("");
  $("#niezw").innerHTML = niezw.map(other).join("");
  $("#szara").innerHTML = szare.map(other).join("");

  $("#metodaTxt").innerHTML = t.metoda.map(([h, p]) => `<div><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join("");
  $("#zglosTxt").innerHTML = t.zglos.map(([h, p]) => `<div><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join("");
  $("#zglosBtn").innerHTML = KONFIG.repo
    ? `<a class="btn" rel="noopener" target="_blank" href="https://github.com/${esc(KONFIG.repo)}/issues/new?template=zgloszenie.yml">${esc(t.zglosBtn)}</a>`
    : `<span class="sub">${esc(t.zglosBrak)}</span>`;
  $("#bladLink").innerHTML = KONFIG.repo ? `<a rel="noopener" target="_blank" href="https://github.com/${esc(KONFIG.repo)}/issues/new?template=blad.yml">${esc(t.blad)}</a>` : "";
  $("#stopka").innerHTML = t.stopka(parseInt(KONFIG.dataDanych.slice(8), 10) + " " + dat(KONFIG.dataDanych.slice(0, 7))).map(p => `<p>${esc(p)}</p>`).join("");

  if (sel >= 0) markList(sel);
  if (window.__sfera) window.__sfera.relabel();
}

/* ---------- zaznaczanie ---------- */
let sel = -1;
function markList(i) { document.querySelectorAll(".ent").forEach(e => e.classList.toggle("sel", +e.dataset.i === i)); }
function cardHtml(u) {
  const t = T[lang], x = `<button class="x" type="button" aria-label="${esc(t.zamknij)}">×</button><h3>${esc(L(u.nazwa))}</h3>`;
  const badge = u.znak === "szary" ? "" : `<span class="badge" style="background:var(${cv(u)})">${esc(L(PASMA[u.pasmo]))}</span>`;
  if (u.znak === "strzalka") {
    const rows = u.wyniki.filter(r => typeof r.w === "number").map(r =>
      `<li><b style="color:var(${cv(u)})">${num(r.w)}</b><span>${esc(dat(r.data))} · ${esc(t[r.rola])}</span></li>`).join("");
    return `${x}${badge}<ul>${rows}</ul><a href="#u-${u.id}">${esc(t.szczegoly)}</a>`;
  }
  return `${x}${badge}<p class="cv"><b style="color:var(${cv(u)})">${esc(wartosc(u))}</b> · ${esc(t.znak[u.znak])}</p>
    <p class="cd">${esc(t.opis[u.znak])}${u.grupa ? ` ${esc(t.porownanie)}: ${esc(L(u.grupa))}.` : ""}</p><a href="#u-${u.id}">${esc(t.szczegoly)}</a>`;
}
function select(i, opts = {}) {
  sel = i; markList(i);
  const card = $("#card");
  if (i < 0) card.hidden = true; else { card.innerHTML = cardHtml(U[i]); card.hidden = false; }
  if (window.__sfera) window.__sfera.focus(i, opts);
}
$("#card").addEventListener("click", e => { if (e.target.closest(".x")) select(-1); });
document.addEventListener("click", e => {
  const h = e.target.closest(".ent-h");
  if (h) {
    $("#fig").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    select(+h.dataset.i);
  }
  const lb = e.target.closest(".lang button");
  if (lb) { lang = lb.dataset.lang; renderTexts(); if (sel >= 0) select(sel, { keepView: true }); }
});

/* ---------- 3D ---------- */
function init3D() {
  const fig = $("#fig"), cvs = $("#cv"), lw = $("#labels"), ldw = $("#leaders");
  if (!window.THREE || !THREE.OrbitControls) { $("#fail").style.display = "grid"; return; }
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: cvs, antialias: true, alpha: true }); }
  catch (e) { $("#fail").style.display = "grid"; return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const R = 2.2, CAP = 1.45;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  const startPos = new THREE.Vector3(4.8, 2.1, 5.3);
  cam.position.copy(startPos);
  const ctl = new THREE.OrbitControls(cam, cvs);
  ctl.enableDamping = true; ctl.enablePan = false; ctl.minDistance = 4; ctl.maxDistance = 14;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  ctl.autoRotateSpeed = 0.6;
  const bSpin = $("#tSpin");
  const setSpin = on => { ctl.autoRotate = on; bSpin.setAttribute("aria-pressed", on); };
  setSpin(!reduce);

  const C = k => new THREE.Color(cssv(k));
  const COL = { ponad: C("--ponad"), zawod: C("--zawod"), ponizej: C("--ponizej"), niezw: C("--niezw"), szary: C("--szary"), ink: C("--ink"), mute: C("--mute") };
  const bgc = C("--bg"), dark = (bgc.r + bgc.g + bgc.b) / 3 < 0.5;
  const lighter = c => c.clone().lerp(dark ? new THREE.Color(1, 1, 1) : bgc, 0.45);

  /* kierunki: każda grupa wokół jednego wierzchołka czworościanu (decyzja graficzna) */
  const VERT = { A: [1, 1, 1], L: [-1, 1, -1], W: [1, -1, -1], P: [-1, -1, 1] };
  const dirs = [];
  Object.keys(VERT).forEach(g => {
    const c = new THREE.Vector3(...VERT[g]).normalize();
    const t1 = new THREE.Vector3(0, 1, 0).cross(c).normalize(), t2 = c.clone().cross(t1).normalize();
    const idx = U.filter(u => u.g === g).map(u => u.i);
    idx.forEach((i, k) => {
      const a = k / idx.length * Math.PI * 2 + 0.4, s = 0.62;
      dirs[i] = c.clone().multiplyScalar(Math.cos(s)).add(t1.clone().multiplyScalar(Math.sin(s) * Math.cos(a))).add(t2.clone().multiplyScalar(Math.sin(s) * Math.sin(a))).normalize();
    });
  });

  /* badania matematyczne: ok. 25° od matematyki konkursowej (decyzja graficzna) */
  const iM = U.findIndex(u => u.id === "matematyka"), iB = U.findIndex(u => u.id === "badmat");
  if (iM >= 0 && iB >= 0) {
    const ax = dirs[iM].clone().cross(dirs[U.findIndex(u => u.id === "icpc")]).normalize();
    dirs[iB] = dirs[iM].clone().applyAxisAngle(ax, -25 * Math.PI / 180).normalize();
  }

  /* sfera = 1: przerywane okręgi + delikatne wypełnienie */
  const sph = new THREE.Group();
  sph.add(new THREE.Mesh(new THREE.SphereGeometry(R, 48, 32), new THREE.MeshBasicMaterial({ color: C("--fig1"), transparent: true, opacity: 0.35, depthWrite: false })));
  const dashM = new THREE.LineDashedMaterial({ color: COL.mute, dashSize: 0.06, gapSize: 0.07, transparent: true, opacity: 0.4 });
  const circle = fn => { const p = []; for (let k = 0; k <= 128; k++) p.push(fn(k / 128 * Math.PI * 2)); const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(p), dashM); l.computeLineDistances(); sph.add(l); };
  for (let lat = -60; lat <= 60; lat += 30) { const y = R * Math.sin(lat * Math.PI / 180), r = R * Math.cos(lat * Math.PI / 180); circle(t => new THREE.Vector3(r * Math.cos(t), y, r * Math.sin(t))); }
  for (let lon = 0; lon < 180; lon += 30) { const a = lon * Math.PI / 180; circle(t => new THREE.Vector3(R * Math.cos(t) * Math.cos(a), R * Math.sin(t), R * Math.cos(t) * Math.sin(a))); }
  scene.add(sph);
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), new THREE.MeshBasicMaterial({ color: COL.ink })));

  /* znaki */
  const up = new THREE.Vector3(0, 1, 0);
  const objs = [], pick = [];
  const cyl = (a, b, r, mat, open) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, Math.max(0.001, b - a), 10, 1, !!open), mat); m.position.y = (a + b) / 2; return m; };
  U.forEach(u => {
    const grp = new THREE.Group(), mats = [];
    const reg = (m, o) => { mats.push(m); m.userData.base = m.opacity; grp.add(o); return o; };
    const mat = (c, op) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op, depthWrite: op >= 1 });
    /* mgła/rozmycie: odcinki o zmiennej przezroczystości */
    const fade = (r0, r1, prof, c, rad) => { const N = 16; for (let k = 0; k < N; k++) { const a = r0 + (r1 - r0) * k / N, b = r0 + (r1 - r0) * (k + 1) / N, op = 0.8 * prof((k + .5) / N); if (op > 0.01) { const m = mat(c, op); m.side = THREE.DoubleSide; reg(m, cyl(a, b, rad, m, true)); } } };
    const dotted = (a, b, c) => { const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, a, 0), new THREE.Vector3(0, b, 0)]); const m = new THREE.LineDashedMaterial({ color: c, dashSize: 0.03, gapSize: 0.07, transparent: true, opacity: 0.8 }); const l = new THREE.Line(g, m); l.computeLineDistances(); reg(m, l); };
    const ring = (y, c) => { const m = mat(c, 0.95); const t = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.009, 8, 24), m); t.rotation.x = Math.PI / 2; t.position.y = y; reg(m, t); };
    let ext = R;
    if (u.znak === "strzalka") {
      const base = COL[u.pasmo], lite = lighter(base);
      const Ln = Math.min(u.nowy.w, CAP) * R, head = Math.min(0.2, Ln * 0.35);
      const low = u.stare.filter(r => r.w < u.nowy.w).map(r => Math.min(r.w, CAP) * R);
      const high = u.stare.filter(r => r.w > u.nowy.w).map(r => Math.min(r.w, CAP) * R);
      const split = low.length ? Math.min(...low) : Ln - head;
      const mB = mat(base, 1), mL = mat(lite, 1);
      reg(mB, cyl(0, Math.min(split, Ln - head), 0.016, mB));
      if (low.length && split < Ln - head) reg(mL, cyl(split, Ln - head, 0.022, mL));
      const cm = low.length ? mL : mB, cone = new THREE.Mesh(new THREE.ConeGeometry(0.06, head, 18), cm); cone.position.y = Ln - head / 2; grp.add(cone);
      low.concat(high).forEach(y => ring(y, COL.ink));
      if (high.length) { const m = mat(base, 0.28); reg(m, cyl(Ln, Math.max(...high), 0.016, m)); }
      ext = Math.max(Ln, ...high);
    } else if (u.znak === "przedzial") {
      const c = COL[u.pasmo], lo = u.lo * R, hi = Math.max(Math.min(u.hi, CAP) * R, lo + 0.05);
      const m = mat(c, 1); reg(m, cyl(0, lo, 0.012, m)); ring(lo, c);
      fade(lo, hi, t => 0.95 - 0.8 * t, c, 0.032); ext = hi;
    } else if (u.znak === "poza" || u.znak === "niezw") {
      const c = COL[u.pasmo]; dotted(0, R, c); fade(R, CAP * R, t => 0.8 * (1 - t), c, 0.032); ext = CAP * R;
    } else if (u.znak === "wewnatrz") {
      const c = COL[u.pasmo]; dotted(0, 0.15 * R, c); fade(0.15 * R, R, t => t < 0.5 ? 1.1 * t : t > 0.92 ? (1 - t) / 0.08 * 0.55 : 0.55, c, 0.032);
    } else if (u.znak === "powierzchnia") {
      const c = COL[u.pasmo]; dotted(0, 0.6 * R, c); fade(0.6 * R, 1.4 * R, t => 0.75 * (1 - Math.abs(2 * t - 1)), c, 0.032); ext = 1.4 * R;
    } else {
      const m = mat(COL.szary, 0.95), dot = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), m); dot.position.y = R; reg(m, dot);
    }
    const hit = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, ext, 6), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = ext / 2; hit.userData.i = u.i; grp.add(hit); pick.push(hit);
    u.tipR = ext;
    grp.quaternion.setFromUnitVectors(up, dirs[u.i]);
    scene.add(grp);
    objs[u.i] = { grp, mats };
  });

  /* etykiety */
  const labPos = U.map(u => dirs[u.i].clone().multiplyScalar(u.znak === "szary" ? R * 1.09 : Math.max(u.tipR + 0.28, R * 0.75)));
  const lead = U.map(u => u.znak === "strzalka" && R * 0.75 > u.tipR + 0.28);
  function relabel() {
    lw.innerHTML = U.map(u => {
      const extra = u.i === sel && u.znak === "strzalka" ? u.stare.map(r => ` <span class="old">· ${esc(dat(r.data))}: ${num(r.w)}</span>`).join("") : "";
      return `<button type="button" class="lbl${u.znak === "szary" ? " g" : ""}${u.i === sel ? " sel" : ""}" data-i="${u.i}" style="color:var(${cv(u)})">${esc(L(u.krotka))}${u.znak === "szary" ? "" : ` <span class="lv">${esc(wartosc(u))}</span>`}${extra}</button>`;
    }).join("");
    ldw.innerHTML = `<svg width="100%" height="100%" style="position:absolute;inset:0">${U.map(u => lead[u.i] ? `<line data-i="${u.i}" stroke="var(${cv(u)})" stroke-dasharray="3 3" stroke-opacity=".6"/>` : "").join("")}</svg>`;
  }
  relabel();
  lw.addEventListener("click", e => { const b = e.target.closest(".lbl"); if (b) select(+b.dataset.i); });
  let hoverLbl = false;
  lw.addEventListener("pointerover", e => { if (e.target.closest(".lbl")) hoverLbl = true; });
  lw.addEventListener("pointerout", e => { if (e.target.closest(".lbl")) hoverLbl = false; });

  let showAll = true;
  $("#tGray").addEventListener("click", e => { showAll = !showAll; e.currentTarget.setAttribute("aria-pressed", showAll); });
  bSpin.addEventListener("click", () => setSpin(!ctl.autoRotate));

  /* animacja kamery: obrót tak, by wybrany znak leżał w płaszczyźnie ekranu */
  let anim = null;
  function flyTo(target, ms) {
    const from = cam.position.clone(), d0 = from.length(), d1 = target.length();
    const a = from.clone().normalize(), b = target.clone().normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(a, b);
    const t0 = performance.now(), dur = reduce ? 1 : ms;
    anim = now => {
      const t = Math.min(1, (now - t0) / dur), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const qi = new THREE.Quaternion().slerp(q, e);
      cam.position.copy(a.clone().applyQuaternion(qi).multiplyScalar(d0 + (d1 - d0) * e));
      if (t >= 1) anim = null;
    };
  }
  function focus(i, opts) {
    objs.forEach((o, k) => o.mats.forEach(m => { m.opacity = (i < 0 || k === i) ? m.userData.base : m.userData.base * 0.2; }));
    relabel();
    if (i < 0 || opts.keepView) return;
    setSpin(false);
    const d = dirs[i];
    let p = cam.position.clone(); p.sub(d.clone().multiplyScalar(p.dot(d)));
    if (p.length() < 0.01) p = new THREE.Vector3(0, 1, 0).cross(d);
    p.normalize().add(d.clone().multiplyScalar(0.3)).normalize().multiplyScalar(cam.position.length());
    flyTo(p, 900);
  }
  $("#tReset").addEventListener("click", () => { select(-1); flyTo(startPos.clone(), 800); setSpin(!reduce); });
  window.__sfera = { focus, relabel };

  /* klikanie w znaki */
  const ray = new THREE.Raycaster(), mv = new THREE.Vector2(); let down = null;
  cvs.addEventListener("pointerdown", e => { down = [e.clientX, e.clientY]; });
  cvs.addEventListener("pointerup", e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const b = cvs.getBoundingClientRect(); mv.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1);
    ray.setFromCamera(mv, cam);
    const h = ray.intersectObjects(pick)[0];
    if (h) select(h.object.userData.i);
  });
  ctl.addEventListener("start", () => { anim = null; });

  const size = () => { const w = fig.clientWidth, h = fig.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h;
    cam.fov = cam.aspect < 1 ? Math.min(80, 2 * Math.atan(Math.tan(20 * Math.PI / 180) / cam.aspect) * 180 / Math.PI) : 40;
    cam.updateProjectionMatrix(); };
  const sizeObs = new ResizeObserver(size); sizeObs.observe(fig); size();

  const v = new THREE.Vector3(), vc = new THREE.Vector3();
  function loop(now) {
    if (anim) anim(now);
    const spin = ctl.autoRotate; if (hoverLbl) ctl.autoRotate = false;
    ctl.update(); ctl.autoRotate = spin;
    renderer.render(scene, cam);
    const w = fig.clientWidth, h = fig.clientHeight, camDir = cam.position.clone().normalize();
    const lbls = lw.children, lines = ldw.querySelectorAll("line");
    /* najpierw wybrana, potem strzałki, potem reszta z przodu sfery; etykieta bez strzałki,
       która nachodzi na już postawioną, jest ukrywana (znak zostaje i da się go kliknąć) */
    const items = [];
    for (const el of lbls) {
      const i = +el.dataset.i, u = U[i];
      v.copy(labPos[i]).project(cam);
      const front = dirs[i].dot(camDir);
      if (!el._w) { el._w = el.offsetWidth; el._h = el.offsetHeight; }
      const hw = el._w / 2 + 4, x = Math.max(hw, Math.min(w - hw, (v.x * .5 + .5) * w)), y = (-v.y * .5 + .5) * h;
      const pri = i === sel ? 0 : u.znak === "strzalka" || u.znak === "niezw" ? 1 + (1 - front) : u.znak === "szary" ? 20 + (1 - front) : 10 + (1 - front);
      items.push({ el, i, u, x, y, front, pri });
    }
    items.sort((a, b) => a.pri - b.pri);
    const placed = [];
    for (const it of items) {
      const { el, i, u, x, y, front } = it, ww = el._w / 2, hh = el._h / 2;
      el.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
      let op;
      if (i === sel) op = 1;
      else if (u.znak === "strzalka") op = front > -0.15 ? 1 : 0.4;
      else op = !showAll ? 0 : front > 0.05 ? (u.znak === "szary" ? 0.75 : 0.95) : 0;
      if (u.znak !== "strzalka" && op > 0 && i !== sel && placed.some(r => Math.abs(r.x - x) < r.ww + ww + 4 && Math.abs(r.y - y) < r.hh + hh)) op = 0;
      if (op > 0) placed.push({ x, y, ww, hh });
      if (sel >= 0 && i !== sel) op *= 0.4;
      el.style.opacity = op;
      el.style.pointerEvents = op < 0.05 ? "none" : "auto";
      el.style.zIndex = i === sel ? 2 : 1;
    }
    for (const ln of lines) {
      const i = +ln.dataset.i;
      v.copy(dirs[i]).multiplyScalar(U[i].tipR + 0.05).project(cam);
      vc.copy(labPos[i]).multiplyScalar(0.93).project(cam);
      ln.setAttribute("x1", (v.x * .5 + .5) * w); ln.setAttribute("y1", (-v.y * .5 + .5) * h);
      ln.setAttribute("x2", (vc.x * .5 + .5) * w); ln.setAttribute("y2", (-vc.y * .5 + .5) * h);
      ln.style.opacity = sel >= 0 && i !== sel ? 0.3 : 1;
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

renderTexts();
init3D();
const hm = location.hash.match(/^#u-(.+)$/);
if (hm) { const u = U.find(x => x.id === hm[1]); if (u) setTimeout(() => select(u.i), 300); }
})();
