/* =====================================================================
   DANE SFERY UMIEJĘTNOŚCI AI  ·  stan: 9 grudnia 2026
   ---------------------------------------------------------------------
   To jedyny plik, który trzeba edytować, żeby dodać lub poprawić wynik.
   Zasada: każda liczba musi mieć źródło. Bez źródła = nie wpisujemy.

   w      = długość strzałki: wynik AI ÷ wynik NAJLEPSZYCH ludzi w tym samym
            badaniu (1 = najlepsi ludzie). null = brak porównania z najlepszymi.
   rola   = "najnowszy" (wyznacza pełną strzałkę), "wczesniej" (starszy wynik,
            rysowany jako znacznik), "inny" (inny pomiar, tylko na liście).
   status = "ok" (zweryfikowane w źródle pierwotnym) albo "czesc" (częściowo:
            liczba potwierdzona tylko w części źródeł).
   ===================================================================== */

const KONFIG = {
  // Po założeniu konta GitHub wpisz tu "twoj-login/nazwa-repozytorium",
  // np. "kowalski/sfera". Wtedy na stronie pojawi się przycisk zgłoszeń.
  repo: "Omniployee/sfera-ai",
  dataDanych: "2026-12-09"
};

const ZRODLA = {
  afp:      { t: "AFP via The Standard: AI catches up with humans to score 100% at top maths contest (23.07.2026)", u: "https://www.standardmedia.co.ke/sci-tech/article/2001553533/ai-catches-up-with-humans-to-score-100pc-at-top-maths-contest" },
  dmimo:    { t: "Google DeepMind: Gemini Deep Think officially achieves gold-medal standard at IMO (21.07.2025)", u: "https://deepmind.google/discover/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/" },
  astra:    { t: "OpenAI: GPT-6 Astra (vendor-reported)", u: "https://openai.com/index/gpt-6-astra/" },
  cphof:    { t: "CPHOF: ICPC World Finals 2025 standings", u: "https://cphof.org/standings/icpc/2025" },
  techrep:  { t: "TechRepublic: OpenAI and DeepMind at ICPC 2025 (18.09.2025)", u: "https://www.techrepublic.com/article/openai-deepmind-icpc-2025-results/" },
  metr:     { t: "METR: Q4 2026 capability update (20.11.2026)", u: "https://metr.org/blog/2026-11-20-q4-2026-capability-update/" },
  clock:    { t: "ClockBench leaderboard", u: "https://clockbench.ai/" },
  clockpdf: { t: "Alek Safar: ClockBench report (2025)", u: "https://clockbench.ai/ClockBench.pdf" },
  aiidx:    { t: "Stanford HAI: AI Index 2026, Technical Performance", u: "https://hai.stanford.edu/ai-index/2026-ai-index-report/technical-performance" },
  hle:      { t: "Artificial Analysis: Humanity's Last Exam", u: "https://www.artificialanalysis.ai/evaluations/humanitys-last-exam" },
  ei:       { t: "Schlegel, Sommer, Mortillaro: Communications Psychology 3:80 (2025)", u: "https://doi.org/10.1038/s44271-025-00258-x" },
  eiunige:  { t: "UNIGE: Et si l'IA comprenait les émotions mieux que nous ?", u: "https://www.unige.ch/medias/en/2025/et-si-lia-comprenait-les-emotions-mieux-que-nous" },
  pers:     { t: "Hackenburg et al.: AI systems out-persuade expert humans (preprint, 2026)", u: "https://arxiv.org/abs/2606.16475" },
  persm:    { t: "Hölbling, Maier, Feuerriegel: meta-analysis of LLM vs human persuasion (2025)", u: "https://arxiv.org/html/2512.01431v1" },
  write:    { t: "Chakrabarty, Ginsburg, Dhillon: Readers prefer AI vs expert writers (v4, 2026)", u: "https://arxiv.org/abs/2510.13939v4" },
  sci:      { t: "Brodeur et al.: Science (30.04.2026)", u: "https://doi.org/10.1126/science.adz4433" },
  npr:      { t: "NPR: AI doctors, diagnosis study (30.04.2026)", u: "https://www.npr.org/2026/04/30/nx-s1-5804474/ai-doctors-openai-patient-care-diagnosis" },
  gdpi:     { t: "GDPval: ICLR 2026 slides", u: "https://iclr.cc/media/iclr-2026/Slides/10008039_VxIDLgu.pdf" },
  gdpa:     { t: "GDPval (arXiv, 2025)", u: "https://arxiv.org/abs/2510.04374" },
  swep:     { t: "Scale AI: SWE-bench Pro public leaderboard", u: "https://labs.scale.com/leaderboard/swe_bench_pro_public" },
  osw:      { t: "OSWorld: official leaderboard", u: "https://os-world.github.io" },
  osw2:     { t: "OSWorld 2.0", u: "https://osworld-v2.xlang.ai" },
  spat:     { t: "Lu et al.: MathSpatial-Bench (ACM MM 2026)", u: "https://arxiv.org/abs/2602.11635" },
  vsi:      { t: "Yang et al.: VSI-Bench, Thinking in Space", u: "https://arxiv.org/abs/2412.14171" },
  arcl:     { t: "ARC Prize: ARC-AGI-3 leaderboard", u: "https://arcprize.org/leaderboard" },
  arcb:     { t: "ARC Prize 2026: results analysis (04.12.2026)", u: "https://arcprize.org/blog/arc-prize-2026-results-analysis" },
  arcp:     { t: "ARC Prize Foundation: ARC-AGI-3 (arXiv, 2026)", u: "https://arxiv.org/abs/2603.24621" },
  beh26:    { t: "BEHAVIOR Challenge 2026: 2nd-place team paper (arXiv)", u: "https://arxiv.org/abs/2611.13818" },
  rh:       { t: "L. Alpöge: remark (RH and GRH, Lean)", u: "https://alpo.ge/remark.pdf" },
  leanrh:   { t: "Lean community blog: Riemann hypothesis (21.11.2026)", u: "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/" },
  rubin:    { t: "M. Rubinstein: Alpöge–Claude GRH check", u: "https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/" },
  oaimath:  { t: "OpenAI: math (GitHub)", u: "https://github.com/openai/math" },
  quantarh: { t: "Quanta: AI proved the quasi-Riemann hypothesis (19.10.2026)", u: "https://www.quantamagazine.org/ai-proved-the-quasi-riemann-hypothesis-what-happens-now-20261019/" },
  zeta:     { t: "Anthropic: Riemann zeta zeros research", u: "https://www.anthropic.com/research/riemann-zeta" },
  zetalean: { t: "anthropics/zeta-23-lean (GitHub)", u: "https://github.com/anthropics/zeta-23-lean" },
  erdosud:  { t: "Alon, Bloom, Gowers et al.: unit distance counterexample (arXiv)", u: "https://arxiv.org/abs/2605.20695" },
  quantaer: { t: "Quanta: why the Erdős problems are falling to AI (03.08.2026)", u: "https://www.quantamagazine.org/why-the-legendary-erdos-problems-are-falling-to-ai-20260803/" },
  jacx:     { t: "L. Alpöge on X: Jacobian conjecture counterexample", u: "https://x.com/__alpoge__/status/2079028340955197566" },
  jactao:   { t: "T. Tao blog (21.07.2026)", u: "https://terrytao.wordpress.com/2026/07/21/" },
  hadam:    { t: "Epoch AI: FrontierMath open problems, Hadamard 668", u: "https://epoch.ai/frontiermath/open-problems/hadamard" },
  beh25:    { t: "BEHAVIOR Challenge 2025 leaderboard", u: "https://behavior.stanford.edu/challenge/archive/2025/leaderboard.html" }
};

const GRUPY = {
  A: { pl: "Myślenie abstrakcyjne", en: "Abstract thinking" },
  L: { pl: "Język i ludzie", en: "Language and people" },
  W: { pl: "Praca i sprawczość", en: "Work and agency" },
  P: { pl: "Percepcja, uczenie się, ciało", en: "Perception, learning, body" }
};

const PASMA = {
  ponad: { pl: "Powyżej najlepszego wyniku człowieka", en: "Above the best human result" },
  zawod: { pl: "Na poziomie wyników człowieka", en: "At human level" },
  ponizej: { pl: "Poniżej wyników człowieka", en: "Below human results" },
  niezw: { pl: "Niezweryfikowane", en: "Unverified" }
};

const UMIEJETNOSCI = [
  /* ---------------- STRZAŁKI: porównanie z najlepszymi ludźmi ---------------- */
  {
    id: "matematyka", g: "A",
    nazwa: { pl: "Matematyka konkursowa", en: "Competition mathematics" },
    krotka: { pl: "Matematyka konkursowa", en: "Competition math" },
    pasmo: "zawod",
    dlaczego: { pl: "Wynik AI to komplet punktów, tak samo jak u najlepszych uczestników. Wyższego wyniku w tym konkursie nie ma.",
                en: "The AI result is full marks, the same as the best contestants. No higher score exists in this contest." },
    wyniki: [
      { data: "2026-07", w: 1.00, rola: "najnowszy", status: "czesc",
        ai: { pl: "42/42 pkt na Międzynarodowej Olimpiadzie Matematycznej 2026 (Xiaohongshu dots-note-3.0, oceniony przez organizatorów wg AFP)",
              en: "42/42 at the International Mathematical Olympiad 2026 (Xiaohongshu dots-note-3.0, graded by the organisers according to AFP)" },
        ludzie: { pl: "Najlepsi uczestnicy: 7 z 666 osób miało 42/42", en: "Best contestants: 7 of 666 scored 42/42" },
        obl: "42 ÷ 42 = 1,00", src: ["afp"] },
      { data: "2025-07", w: 0.83, rola: "wczesniej", status: "czesc",
        ai: { pl: "35/42 pkt, złoty medal na IMO 2025 (Gemini Deep Think, oficjalnie oceniony)", en: "35/42, gold medal at IMO 2025 (Gemini Deep Think, officially graded)" },
        ludzie: { pl: "Najlepsi uczestnicy IMO 2025: 42/42", en: "Best IMO 2025 contestants: 42/42" },
        obl: "35 ÷ 42 = 0,83", src: ["dmimo"] },
      { data: "2026-09", w: null, rola: "inny", status: "czesc",
        ai: { pl: "97,6–98% w FrontierMath Tier 4 (GPT-6 Astra, dane producenta)", en: "97.6–98% on FrontierMath Tier 4 (GPT-6 Astra, vendor-reported)" },
        ludzie: { pl: "Brak wyniku człowieka, więc ten wynik nie wpływa na długość strzałki", en: "No human result, so this result does not set the arrow length" },
        src: ["astra", "metr"] }
    ],
    uwaga: { pl: "Wynik z 2026 r. potwierdzony przez AFP; komunikatu IMO jeszcze nie sprawdziliśmy.", en: "The 2026 result is reported by AFP; the official IMO statement has not been checked yet." }
  },
  {
    id: "icpc", g: "A",
    nazwa: { pl: "Programowanie konkursowe", en: "Competitive programming" },
    krotka: { pl: "Kod konkursowy", en: "Coding contests" },
    pasmo: "ponad",
    dlaczego: { pl: "Wynik AI (liczba rozwiązanych zadań) wyższy niż wynik najlepszej ludzkiej drużyny.", en: "AI result (problems solved) higher than the best human team's result." },
    wyniki: [
      { data: "2025-09", w: 1.09, rola: "najnowszy", status: "czesc",
        ai: { pl: "12/12 zadań na finałach ICPC 2025 (OpenAI: GPT-5 + model eksperymentalny, poza oficjalną klasyfikacją)",
              en: "12/12 problems at the ICPC World Finals 2025 (OpenAI: GPT-5 + experimental model, outside the official ranking)" },
        ludzie: { pl: "Najlepsza drużyna (Uniwersytet Petersburski): 11/12", en: "Best team (St Petersburg State University): 11/12" },
        obl: "12 ÷ 11 = 1,09", src: ["cphof", "techrep"] },
      { data: "2025-09", w: null, rola: "inny", status: "czesc",
        ai: { pl: "10/12 zadań w tym samym konkursie (Gemini 2.5 Deep Think)", en: "10/12 problems in the same contest (Gemini 2.5 Deep Think)" },
        ludzie: { pl: "Najlepsza drużyna: 11/12 (iloraz 0,91)", en: "Best team: 11/12 (ratio 0.91)" },
        src: ["techrep"] }
    ],
    uwaga: { pl: "Wynik AI zgłosił sam OpenAI; system AI był oceniany poza oficjalną klasyfikacją.", en: "The AI result was reported by OpenAI itself; the AI system was scored outside the official ranking." }
  },
  {
    id: "badania", g: "W",
    nazwa: { pl: "Otwarte badania", en: "Open-ended research" },
    krotka: { pl: "Badania", en: "Research" },
    pasmo: "ponizej",
    dlaczego: { pl: "W zadaniu, które wyznacza strzałkę, najlepszy wynik systemu AI jest wyraźnie niższy niż rekord ludzki.", en: "On the task that sets the arrow, the best AI system result is far below the human record." },
    wyniki: [
      { data: "2026-11", w: 0.38, rola: "najnowszy", status: "ok",
        ai: { pl: "15,7% przyspieszenia treningu NanoGPT w 48 h (najlepszy wynik systemu AI)", en: "15.7% NanoGPT training speed-up in 48 h (best AI system result)" },
        ludzie: { pl: "Rekord ludzki: 41% w ok. 60 h", en: "Human record: 41% in about 60 h" },
        obl: "15,7 ÷ 41 = 0,38", src: ["metr"] },
      { data: "2026-11", w: null, rola: "inny", status: "ok",
        ai: { pl: "Wyniki AI: mediana 96.–98. percentyla w konkursach AZsPCs; wyższe wyniki miało ok. 4 ludzi", en: "AI results: median 96th–98th percentile in AZsPCs contests; about 4 humans scored higher" },
        ludzie: { pl: "Uczestnicy AZsPCs (97–413 na konkurs)", en: "AZsPCs contestants (97–413 per contest)" },
        src: ["metr"] }
    ],
    uwaga: { pl: "Ludzie i AI mieli różny czas (60 h wobec 48 h).", en: "Humans and AI had different time budgets (60 h vs 48 h)." }
  },
  {
    id: "zegary", g: "P",
    nazwa: { pl: "Odczytywanie godziny z tarczy zegara (ClockBench)", en: "Telling time from an analog clock face (ClockBench)" },
    krotka: { pl: "Odczyt godziny z zegara", en: "Telling time (clocks)" },
    pasmo: "ponizej",
    dlaczego: { pl: "Wynik AI niższy niż wynik najlepszego człowieka i niższy niż średnia uczestników badania (90,7%).", en: "AI result lower than the best human's and lower than the participants' average (90.7%)." },
    wyniki: [
      { data: "2026", w: 0.92, rola: "najnowszy", status: "czesc",
        ai: { pl: "87,8% w ClockBench (Claude Fable 5.2 Max)", en: "87.8% on ClockBench (Claude Fable 5.2 Max)" },
        ludzie: { pl: "Najlepszy człowiek: 95%; średnio: 90,7%", en: "Best human: 95%; average: 90.7%" },
        obl: "87,8 ÷ 95 = 0,92", src: ["clock"] },
      { data: "2026", w: 0.53, rola: "wczesniej", status: "ok",
        ai: { pl: "50,6% (GPT-5.4 High), wg AI Index 2026", en: "50.6% (GPT-5.4 High), per AI Index 2026" },
        ludzie: { pl: "Średnio 90,7%. Pozycję na sferze liczymy względem 95% najlepszego człowieka z ClockBench", en: "Average 90.7%. The sphere position uses the best human's 95% from ClockBench" },
        obl: "50,6 ÷ 95 = 0,53", src: ["aiidx"] },
      { data: "2025-09", w: 0.14, rola: "wczesniej", status: "ok",
        ai: { pl: "13,3% (Gemini 2.5 Pro)", en: "13.3% (Gemini 2.5 Pro)" },
        ludzie: { pl: "5 osób, średnio 89,1%. Pozycję na sferze liczymy względem 95% najlepszego człowieka z ClockBench", en: "5 people, average 89.1%. The sphere position uses the best human's 95% from ClockBench" },
        obl: "13,3 ÷ 95 = 0,14", src: ["clockpdf"] }
    ],
    uwaga: { pl: "Strona ClockBench nie mówi, kim byli ludzie ani kiedy zaktualizowano wyniki.", en: "The ClockBench site does not say who the human participants were or when results were updated." }
  },

  /* ---------------- SZARE: brak porównania z najlepszymi ludźmi ---------------- */
  { id: "hle", g: "A", nazwa: { pl: "Wiedza ekspercka (HLE)", en: "Expert knowledge (HLE)" },
    powod: { pl: "Brak wiarygodnego wyniku ludzi", en: "No reliable human result" },
    wyniki: [ { data: "2026", status: "czesc", ai: { pl: "74,3% w Humanity's Last Exam (Claude Fable 5.2 Max, pomiar niezależny)", en: "74.3% on Humanity's Last Exam (Claude Fable 5.2 Max, independent)" }, src: ["hle"] } ] },
  { id: "emocje", g: "L", nazwa: { pl: "Rozumienie emocji", en: "Understanding emotions" },
    powod: { pl: "Porównanie z typowymi ludźmi", en: "Compared with typical people" },
    wyniki: [ { data: "2025", status: "ok", ai: { pl: "81% średnio w 5 testach inteligencji emocjonalnej (6 modeli z 2024 r.); ludzie w próbach walidacyjnych: 56%", en: "81% average on 5 emotional-intelligence tests (6 models from 2024); people in validation samples: 56%" }, src: ["ei", "eiunige"] } ] },
  { id: "perswazja", g: "L", nazwa: { pl: "Perswazja", en: "Persuasion" },
    powod: { pl: "Porównanie z najlepszymi, ale bez liczby", en: "Compared with the best, but no number yet" },
    wyniki: [
      { data: "2026-11", status: "czesc", ai: { pl: "Skuteczność perswazji tekstów AI wyższa niż mistrzów debat i zawodowych ankieterów; autorzy piszą o przewadze „niezawodnej” (18 978 rozmów, 6 923 osoby; preprint)", en: "Persuasive effect of AI-generated messages higher than that of debate champions and professional canvassers; the authors call the difference \"reliable\" (18,978 conversations, 6,923 people; preprint)" }, src: ["pers"] },
      { data: "2025", status: "ok", ai: { pl: "Metaanaliza 7 badań: brak różnicy między skutecznością perswazji AI i ludzi, głównie typowych (g = 0,02)", en: "Meta-analysis of 7 studies: no difference in persuasive effect between AI and mostly typical humans (g = 0.02)" }, src: ["persm"] } ] },
  { id: "pisanie", g: "L", nazwa: { pl: "Pisanie codzienne", en: "Everyday writing" },
    powod: { pl: "Porównanie z ekspertami (iloraz szans)", en: "Compared with experts (odds ratio)" },
    wyniki: [ { data: "2026-03", status: "ok", ai: { pl: "Zwykli czytelnicy wyżej oceniają jakość tekstu AI niż tekstu pisarzy po MFA: iloraz szans 1,82", en: "General readers prefer AI text quality over MFA-trained writers: odds ratio 1.82" }, src: ["write"] } ] },
  { id: "literatura", g: "L", nazwa: { pl: "Pisanie literackie", en: "Literary writing" },
    powod: { pl: "Porównanie z ekspertami (iloraz szans)", en: "Compared with experts (odds ratio)" },
    wyniki: [ { data: "2026-03", status: "ok", ai: { pl: "Eksperci po MFA oceniają tekst AI z promptu niżej (iloraz szans 0,13 za jakość); tekst z modelu dostrojonego oceniają wyżej (1,87)", en: "MFA experts rate prompted AI text lower (odds ratio 0.13 for quality); text from a fine-tuned model is rated higher (1.87)" }, src: ["write"] } ] },
  { id: "diagnoza", g: "W", nazwa: { pl: "Diagnoza medyczna", en: "Medical diagnosis" },
    powod: { pl: "Porównanie z dwoma lekarzami", en: "Compared with two physicians" },
    wyniki: [ { data: "2026-04", status: "czesc", ai: { pl: "67,1% trafnych diagnoz na 76 przypadkach z SOR (o1-preview); lekarze prowadzący: 55,3% i 50,0%", en: "67.1% correct diagnoses on 76 real ER cases (o1-preview); attending physicians: 55.3% and 50.0%" }, src: ["sci", "npr"] } ] },
  { id: "biuro", g: "W", nazwa: { pl: "Praca biurowa (GDPval)", en: "Office work (GDPval)" },
    powod: { pl: "Porównanie z ekspertami branżowymi", en: "Compared with industry experts" },
    wyniki: [
      { data: "2026-04", status: "czesc", ai: { pl: "ok. 74% wygranych i remisów z ekspertami (44 zawody, średnio 14 lat doświadczenia)", en: "About 74% wins and ties against experts (44 occupations, 14 years' experience on average)" }, src: ["gdpi"] },
      { data: "2025-10", status: "ok", ai: { pl: "47,6% wygranych i remisów (Claude Opus 4.1)", en: "47.6% wins and ties (Claude Opus 4.1)" }, src: ["gdpa"] } ] },
  { id: "inzynieria", g: "W", nazwa: { pl: "Inżynieria oprogramowania", en: "Software engineering" },
    powod: { pl: "Brak liczbowego wyniku ludzi", en: "No numeric human result" },
    wyniki: [
      { data: "2026-09", status: "czesc", ai: { pl: "61,5% w SWE-bench Pro (Meta Muse Spark 1.1); test nie mierzy ludzi", en: "61.5% on SWE-bench Pro (Meta Muse Spark 1.1); the test does not measure humans" }, src: ["swep"] },
      { data: "2026-11", status: "ok", ai: { pl: "Wynik najlepszego modelu wyższy niż wynik każdego programisty na 3 zadaniach z pomiarem ludzi", en: "Best model result higher than every human developer's on 3 tasks with human measurement" }, src: ["metr"] } ] },
  { id: "komputer", g: "W", nazwa: { pl: "Obsługa komputera", en: "Computer use" },
    powod: { pl: "Porównanie z typowymi ludźmi", en: "Compared with typical people" },
    wyniki: [
      { data: "2026-07", status: "czesc", ai: { pl: "90,19% w OSWorld-Verified; ludzie: 72,36% (mierzeni na pierwotnym zbiorze)", en: "90.19% on OSWorld-Verified; humans: 72.36% (measured on the original set)" }, src: ["osw"] },
      { data: "2026-09", status: "czesc", ai: { pl: "44,33% pełnego ukończenia w OSWorld 2.0 (Claude Opus 5); bez wyniku ludzi", en: "44.33% full completion on OSWorld 2.0 (Claude Opus 5); no human result" }, src: ["osw2"] } ] },
  { id: "osad", g: "W", nazwa: { pl: "Osąd w pracy trudnej do sprawdzenia", en: "Judgment on hard-to-check work" },
    powod: { pl: "Porównanie z ekspertami, bez liczby", en: "Compared with experts, no number" },
    wyniki: [ { data: "2026-11", status: "ok", ai: { pl: "Wyniki wielu modeli wyższe niż ekspertów z 5 minutami na zadanie; wynik żadnego publicznego modelu nie jest równy wynikowi ekspertów z 15 minutami", en: "Many model results higher than experts given 5 minutes; no public model result equals experts given 15 minutes" }, src: ["metr"] } ] },
  { id: "autonomia", g: "W", nazwa: { pl: "Autonomia w długich zadaniach", en: "Long-task autonomy" },
    powod: { pl: "Brak wyniku ludzi", en: "No human result" },
    wyniki: [ { data: "2026-11", status: "ok", ai: { pl: "Horyzont 50%: ok. 40 h (95% CI 13–2645 h), GPT-6 Astra; METR zaznacza, że pomiary powyżej 16 h są niepewne", en: "50% time horizon: about 40 h (95% CI 13–2645 h), GPT-6 Astra; METR notes that measurements above 16 h are uncertain" }, src: ["metr"] } ] },
  { id: "przestrzen", g: "P", nazwa: { pl: "Rozumowanie przestrzenne", en: "Spatial reasoning" },
    powod: { pl: "Porównanie z typowymi ludźmi", en: "Compared with typical people" },
    wyniki: [
      { data: "2026-04", status: "ok", ai: { pl: "58,5% w MathSpatial-Bench (GPT-5); 80 studentów: 96,3%", en: "58.5% on MathSpatial-Bench (GPT-5); 80 students: 96.3%" }, src: ["spat"] },
      { data: "2024-12", status: "ok", ai: { pl: "45,4% w VSI-Bench (Gemini-1.5 Pro); ludzie: 79,2%", en: "45.4% on VSI-Bench (Gemini-1.5 Pro); humans: 79.2%" }, src: ["vsi"] } ] },
  { id: "uczenie", g: "P", nazwa: { pl: "Uczenie się w nowym środowisku", en: "Learning in a new environment" },
    powod: { pl: "Porównanie z panelem typowych ludzi", en: "Compared with a panel of typical people" },
    wyniki: [
      { data: "2026-12", status: "czesc", ai: { pl: "81,2% w ARC-AGI-3, mierzone względem wydajności ludzi (Claude Fable 5.2)", en: "81.2% on ARC-AGI-3, measured relative to human efficiency (Claude Fable 5.2)" }, src: ["arcl", "arcb"] },
      { data: "2026-03", status: "ok", ai: { pl: "Poniżej 1% w dniu premiery testu", en: "Below 1% at the test's launch" }, src: ["arcp"] } ] },
  { id: "fizyczna", g: "P", nazwa: { pl: "Manipulacja fizyczna", en: "Physical manipulation" },
    powod: { pl: "Brak wyniku ludzi", en: "No human result" },
    wyniki: [
      { data: "2026-11", status: "czesc", ai: { pl: "48,2% pełnego wykonania zadań domowych w symulacji (BEHAVIOR Challenge 2026)", en: "48.2% full completion of household tasks in simulation (BEHAVIOR Challenge 2026)" }, src: ["beh26"] },
      { data: "2025-11", status: "ok", ai: { pl: "12,4% pełnego wykonania (BEHAVIOR Challenge 2025)", en: "12.4% full completion (BEHAVIOR Challenge 2025)" }, src: ["beh25"] } ] },
  { id: "badmat", g: "A", nazwa: { pl: "Badania matematyczne", en: "Mathematical research" },
    powod: { pl: "Wyniki ogłoszone, jeszcze niezrecenzowane", en: "Results announced, not yet peer-reviewed" },
    wyniki: [
      { data: "2026-11", rola: "najnowszy", status: "lean", ai: { pl: "Dowód hipotezy Riemanna i uogólnionej hipotezy Riemanna (GRH) dla funkcji L Dirichleta w formie kodu Lean; przedstawił L. Alpöge (Anthropic) z użyciem Claude. Kod sprawdzony niezależnie, brak recenzji i dowodu czytelnego dla ludzi", en: "Proof of the Riemann hypothesis and GRH for Dirichlet L-functions as Lean code; presented by L. Alpöge (Anthropic) using Claude. Code checked independently; no peer review and no human-readable proof yet" }, src: ["rh", "leanrh", "rubin"] },
      { data: "2026-10", rola: "inny", status: "czesc", ai: { pl: "Quasi-hipoteza Riemanna (zera w pasie 1/12–11/12; wersja 1/8–7/8 sprawdzona w Lean); model OpenAI. Według Quanta większość ekspertów uważa wynik za poprawny", en: "Quasi-Riemann hypothesis (zeros in the strip 1/12–11/12; the 1/8–7/8 version checked in Lean); OpenAI model. Per Quanta most experts consider it correct" }, src: ["oaimath", "quantarh"] },
      { data: "2026-08", rola: "inny", status: "czesc", ai: { pl: "Udział zer funkcji dzeta na prostej krytycznej: co najmniej 67,2%; dotychczasowy najlepszy wynik człowieka 41,6%. Sprawdzone w Lean; źródłem jest firma, brak recenzji", en: "Share of zeta zeros on the critical line: at least 67.2%; previous best human result 41.6%. Checked in Lean; source is the company, no peer review" }, src: ["zeta", "zetalean"] },
      { data: "2026-05", rola: "inny", status: "ok", ai: { pl: "Kontrprzykład obalający hipotezę Erdősa o odległościach jednostkowych (model wewnętrzny OpenAI); dziewięciu matematyków opublikowało sprawdzoną wersję", en: "Counterexample disproving the Erdős unit distance conjecture (OpenAI internal model); nine mathematicians published a checked version" }, src: ["erdosud", "quantaer"] },
      { data: "2026-07", rola: "inny", status: "czesc", ai: { pl: "Kontrprzykład do hipotezy jakobianowej w wymiarze 3 (L. Alpöge z użyciem Claude Fable 5)", en: "Counterexample to the Jacobian conjecture in dimension 3 (L. Alpöge using Claude Fable 5)" }, src: ["jacx", "jactao"] },
      { data: "2026-05", rola: "inny", status: "czesc", ai: { pl: "9 z 353 otwartych problemów Erdősa rozwiązanych przez agenta Google DeepMind; część rozwiązań okazała się już znana w literaturze", en: "9 of 353 open Erdős problems solved by a Google DeepMind agent; some solutions turned out to be already known" }, src: ["quantaer"] },
      { data: "2026", rola: "inny", status: "ok", ai: { pl: "Macierz Hadamarda rzędu 668 znaleziona (Claude + 3 osoby); wynik sprawdzalny komputerowo", en: "Hadamard matrix of order 668 found (Claude + 3 people); computer-checkable" }, src: ["hadam"] }
    ] }
];

/* ---------------------------------------------------------------------
   ZNAKI dla umiejętności bez porównania z najlepszymi ludźmi.
   przedzial    = test w %, porównanie z typowymi ludźmi lub ekspertami:
                  lo = wynik AI ÷ 100%, hi = wynik AI ÷ wynik grupy z badania
   poza         = wynik AI wyższy niż najlepszych ludzi, bez liczby
   wewnatrz     = wynik AI niższy niż ludzi z badania, bez liczby
   powierzchnia = wynik AI wyższy niż typowych ludzi / ekspertów; nie wiadomo,
                  czy wyższy niż najlepszych
   szary        = badanie nie mierzyło ludzi
   pasmo: ponad / zawod / ponizej (kolor znaku)
   --------------------------------------------------------------------- */
const ZNAKI = {
  hle:        { znak: "szary", krotka: { pl: "Wiedza ekspercka", en: "Expert knowledge" } },
  emocje:     { znak: "przedzial", pasmo: "zawod", lo: 0.81, hi: 1.45, krotka: { pl: "Emocje", en: "Emotions" },
                grupa: { pl: "typowi ludzie", en: "typical people" }, obl: "81 ÷ 100 = 0,81 · 81 ÷ 56 = 1,45" },
  perswazja:  { znak: "poza", pasmo: "ponad", krotka: { pl: "Perswazja", en: "Persuasion" },
                grupa: { pl: "najlepsi ludzie (bez liczby)", en: "best humans (no number)" } },
  pisanie:    { znak: "powierzchnia", pasmo: "zawod", krotka: { pl: "Pisanie codzienne", en: "Everyday writing" },
                grupa: { pl: "eksperci", en: "experts" } },
  literatura: { znak: "powierzchnia", pasmo: "zawod", krotka: { pl: "Pisanie literackie", en: "Literary writing" },
                grupa: { pl: "eksperci", en: "experts" },
                przypis: { pl: "Znak pokazuje najwyższy wynik systemu AI w badaniu (model dostrojony, iloraz szans 1,87). Tekst z samego promptu eksperci ocenili niżej (0,13).",
                           en: "The mark shows the highest AI system result in the study (fine-tuned model, odds ratio 1.87). Experts rated text from a prompt alone lower (0.13)." } },
  diagnoza:   { znak: "przedzial", pasmo: "zawod", lo: 0.67, hi: 1.21, krotka: { pl: "Diagnoza", en: "Diagnosis" },
                grupa: { pl: "eksperci (lekarze)", en: "experts (physicians)" }, obl: "67,1 ÷ 100 = 0,67 · 67,1 ÷ 55,3 = 1,21" },
  biuro:      { znak: "powierzchnia", pasmo: "zawod", krotka: { pl: "Praca biurowa", en: "Office work" },
                grupa: { pl: "eksperci", en: "experts" } },
  inzynieria: { znak: "powierzchnia", pasmo: "zawod", krotka: { pl: "Inżynieria oprogr.", en: "Software eng." },
                grupa: { pl: "eksperci", en: "experts" } },
  komputer:   { znak: "przedzial", pasmo: "zawod", lo: 0.90, hi: 1.25, krotka: { pl: "Obsługa komputera", en: "Computer use" },
                grupa: { pl: "typowi ludzie", en: "typical people" }, obl: "90,19 ÷ 100 = 0,90 · 90,19 ÷ 72,36 = 1,25" },
  osad:       { znak: "wewnatrz", pasmo: "ponizej", krotka: { pl: "Osąd", en: "Judgment" },
                grupa: { pl: "eksperci", en: "experts" } },
  autonomia:  { znak: "szary", krotka: { pl: "Autonomia", en: "Autonomy" } },
  przestrzen: { znak: "przedzial", pasmo: "ponizej", lo: 0.59, hi: 0.61, krotka: { pl: "Rozum. przestrzenne", en: "Spatial reasoning" },
                grupa: { pl: "typowi ludzie (studenci)", en: "typical people (students)" }, obl: "58,5 ÷ 100 = 0,59 · 58,5 ÷ 96,3 = 0,61" },
  uczenie:    { znak: "wewnatrz", pasmo: "ponizej", krotka: { pl: "Uczenie się (ARC)", en: "Learning (ARC)" },
                grupa: { pl: "panel typowych ludzi", en: "panel of typical people" },
                przypis: { pl: "ARC-AGI-3 podaje wydajność względem ludzi (81,2%), a nie zwykły odsetek poprawnych odpowiedzi, dlatego bez przedziału.",
                           en: "ARC-AGI-3 reports efficiency relative to humans (81.2%), not a plain share of correct answers, so no interval is drawn." } },
  badmat:     { znak: "niezw", pasmo: "niezw", krotka: { pl: "Badania matematyczne", en: "Math research" },
                przypis: { pl: "Udział systemów AI i ludzi w tych wynikach jest różny i często nieokreślony. Zapowiedź dotyczącą hipotezy abc (grudzień 2026) pomijamy: opublikowano tylko sformułowania, bez dowodów.",
                           en: "The share of AI systems and of people in these results varies and is often unclear. The abc conjecture announcement (December 2026) is omitted: only statements were published, without proofs." } },
  fizyczna:   { znak: "szary", krotka: { pl: "Manipulacja fizyczna", en: "Physical manipulation" } }
};
