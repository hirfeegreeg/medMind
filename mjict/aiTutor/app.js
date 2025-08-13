/* ========= Mini Offline Knowledge Base =========
   Each entry has: keywords (for matching), level (easy/standard/hard),
   and a concise, structured answer.
*/
const KB = [
  {
    topic: "cardiology",
    keywords: ["stemi","nstemi","mi","myocardial infarction","trop","st elevation"],
    level: "standard",
    answer:
`**STEMI vs NSTEMI**
- STEMI: transmural infarct, persistent ST elevation ± new LBBB. Immediate **reperfusion** (PCI within 90 min; fibrinolysis if PCI unavailable and no contraindications).
- NSTEMI: subendocardial injury, ST depression/T-wave inversion; **no fibrinolytics**. Early **DAPT + anticoagulation**, risk-stratify for early invasive strategy.

Core meds for all MI: MONA is outdated; use **Aspirin + P2Y12**, **high-intensity statin**, **anticoagulation**, **beta-blocker (if stable)**, **ACEi/ARB** within 24–48h, **nitro** for pain (avoid in RV infarct), **morphine** only if refractory.`
  },
  {
    topic: "pharmacology",
    keywords: ["anaphylaxis","epi","epinephrine","first line"],
    level: "easy",
    answer:
`**Anaphylaxis – First-line**
- **IM Epinephrine 1:1000 (1 mg/mL) 0.3–0.5 mg** in mid-anterolateral thigh, repeat q5–15 min as needed.
- Place supine, high-flow O₂, IV access, fluid bolus.
- Adjuncts: **H1 antihistamine** (diphenhydramine), **H2 blocker** (famotidine), **corticosteroid** (prevents biphasic), **beta-agonist neb** for bronchospasm.
- Observe ≥4–6 h; prescribe autoinjector + education.`
  },
  {
    topic: "infectious",
    keywords: ["pneumonia","cap","community acquired","curb","crb65"],
    level: "standard",
    answer:
`**Community-Acquired Pneumonia**
- Typical organisms: Strep pneumo, H. influenzae, atypicals (Mycoplasma, Chlamydophila).
- **Severity:** CURB-65/CRB-65 to guide inpatient vs outpatient.
- **Outpatient (no comorbid):** high-dose amoxicillin or doxycycline; macrolide if resistance <25%.
- **Comorbid:** amoxicillin-clavulanate + macrolide OR resp. fluoroquinolone.
- **Inpatient non-ICU:** ceftriaxone + azithro OR moxi/levo.`
  },
  {
    topic: "neuro",
    keywords: ["stroke","ischemic stroke","alteplase","tpa","thrombolysis","window"],
    level: "hard",
    answer:
`**Acute Ischemic Stroke**
- **CT head (non-contrast)** first to exclude bleed.
- **Thrombolysis:** IV alteplase within **4.5 h** of last-known-well if eligible.
- **Thrombectomy:** for large vessel occlusion within **6–24 h** using perfusion criteria.
- BP: if candidate for tPA keep **<185/110** prior to bolus; otherwise permissive HTN up to **220/120** first 24–48h.
- Start **aspirin 160–325 mg** after imaging (and ≥24h after tPA).`
  },
  {
    topic: "general",
    keywords: ["asthma exacerbation","asthma attack","status asthmaticus"],
    level: "standard",
    answer:
`**Acute Asthma Exacerbation (Adult)**
- Assess severity (speaking words only, RR↑, use of accessory muscles, PEF).
- **SABA** (albuterol) q20min x3 ± **ipratropium** for moderate–severe.
- **Systemic steroids** early (prednisone 40–60 mg PO or IV methylpred).
- **O₂** to 93–95%. Consider **MgSO₄ IV** if severe.
- If impending failure: **NIV/intubation**; avoid sedatives that depress respiration.`
  }
];

/* ========= Flashcards ========= */
const FLASHCARDS = [
  {q:"EKG change in hyperkalemia (progression)?", a:"Peaked T → PR prolongation → QRS widening → sine wave → VF/asystole."},
  {q:"Beers criteria purpose?", a:"Identifies potentially inappropriate meds in older adults."},
  {q:"Antidote for acetaminophen toxicity?", a:"N-acetylcysteine (NAC)."},
  {q:"Beck's triad indicates…", a:"Cardiac tamponade: hypotension, JVD, muffled heart sounds."},
  {q:"First-line rate control in Afib with RVR (hemodynamically stable)?", a:"Beta-blocker or non-DHP CCB (e.g., metoprolol, diltiazem)."},
  {q:"Rule of 2's for Meckel’s?", a:"2% population, 2 feet from ileocecal valve, 2 inches long, presents by age 2, 2 types ectopic mucosa."},
  {q:"Empiric meningitis coverage for adults <50?", a:"Ceftriaxone + vancomycin (± ampicillin if immunocompromised)."},
  {q:"Classic triad of Wernicke’s encephalopathy?", a:"Ophthalmoplegia, ataxia, confusion (give thiamine before glucose)."},
  {q:"Duke criteria used for?", a:"Infective endocarditis diagnosis."},
  {q:"When to give Rhogam?", a:"Rh-negative mothers at 28 wks and within 72h postpartum if baby is Rh+ (and after sensitizing events)."}
];

/* ========= Quiz Bank ========= */
const QUIZ = [
  {
    q: "Patient with crushing chest pain, ST elevation in II, III, aVF. Next best step?",
    options: ["Immediate PCI activation", "Start heparin drip only", "Order D-dimer", "Begin aspirin next week"],
    answer: 0,
    why: "Inferior STEMI requires urgent reperfusion—door-to-balloon ≤90 minutes."
  },
  {
    q: "First-line for anaphylaxis?",
    options: ["IV steroids", "Nebulized albuterol", "IM epinephrine 1:1000 in thigh", "H1 antihistamine"],
    answer: 2,
    why: "Epinephrine is life-saving and must be given IM promptly; others are adjuncts."
  },
  {
    q: "Outpatient CAP in a healthy adult—best empiric therapy?",
    options: ["Amoxicillin high dose or doxycycline", "Piperacillin-tazobactam", "IV vancomycin", "Oseltamivir"],
    answer: 0,
    why: "Guidelines support amoxicillin or doxycycline; macrolide if low resistance."
  },
  {
    q: "Hyperkalemia EKG with sine-wave pattern—priority?",
    options: ["Give kayexalate", "Calcium gluconate IV", "Loop diuretic", "Start insulin only"],
    answer: 1,
    why: "Membrane stabilization with IV calcium prevents arrhythmic death."
  },
  {
    q: "tPA window for ischemic stroke in eligible patients?",
    options: ["1 hour", "3 hours", "4.5 hours", "12 hours"],
    answer: 2,
    why: "Standard window is up to 4.5 hours from last-known-well."
  }
];

/* ========= Clinical Cases ========= */
const CASES = [
  {
    stem: "22-year-old with sudden wheeze and dyspnea after dust exposure. RR 28, SpO₂ 92% on room air, speaking in phrases.",
    hints: ["Give SABA early and reassess.", "Add ipratropium if moderate–severe.", "Steroids reduce relapse."],
    answer: "Moderate asthma exacerbation. Treat with SABA q20min x3, add ipratropium, give systemic steroids, O₂ to 93–95%.",
    pearl: "Early steroids shorten ED stay and reduce relapse."
  },
  {
    stem: "64-year-old with chest pain radiating to left arm; ST elevation in V2-V5.",
    hints: ["Anterior STEMI pattern.", "Door-to-balloon ≤90 min.", "Avoid nitrates if hypotensive/RV infarct."],
    answer: "Activate cath lab for PCI. Start DAPT, anticoagulation, statin, beta-blocker if stable.",
    pearl: "Reperfusion is mortality-saving in STEMI."
  },
  {
    stem: "41-year-old with hives, wheeze, hypotension minutes after peanut ingestion.",
    hints: ["Airway and epinephrine.", "Place supine, O₂, IV fluids.", "Adjuncts come later."],
    answer: "Anaphylaxis: IM epinephrine 0.3–0.5 mg 1:1000 in thigh; repeat q5–15 min as needed.",
    pearl: "Delays in epinephrine increase mortality."
  }
];

/* ========= Utilities ========= */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const byView = (id) => $("#view-" + id);
const focusSel = $("#focus");
const diffSel  = $("#difficulty");

/* ========= View Switching ========= */
$$(".menu-item").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    $$(".menu-item").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    const view = btn.dataset.view;
    ["chat","flashcards","quiz","cases"].forEach(v=>{
      byView(v).classList.toggle("hidden", v!==view);
    });
  });
});

/* ========= Chat Logic ========= */
const chatLog = $("#chatLog");
const chatForm = $("#chatForm");
const chatText = $("#chatText");

function addMsg(txt, who="ai"){
  const node = document.createElement("div");
  node.className = "msg " + who;
  node.innerHTML = txt.replace(/\n/g,"<br>");
  chatLog.appendChild(node);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function matchAnswer(query){
  const q = query.toLowerCase();
  // Prefer entries matching both focus and keywords
  const focus = focusSel.value;
  const diff  = diffSel.value;

  // Score function
  const scoreOf = (entry) => {
    let s = 0;
    entry.keywords.forEach(k=>{
      if(q.includes(k)) s += 3;
    });
    if(entry.topic===focus) s += 2;
    if(entry.level===diff) s += 1;
    return s;
  };

  let best = null, bestScore = 0;
  KB.forEach(e=>{
    const sc = scoreOf(e);
    if(sc>bestScore){bestScore=sc; best=e;}
  });

  if(bestScore===0){
    return `I don’t have a perfect match, but here’s how to reason it out:
- Clarify **diagnosis**, **severity**, and **red flags**.
- State first-line **stabilization** (airway, breathing, circulation).
- Provide **evidence-based first-line therapy** and what to **avoid**.
- End with a 1-line **pearls** summary.

Try asking about: *STEMI vs NSTEMI*, *anaphylaxis first-line*, *CAP therapy*, *ischemic stroke window*, or *acute asthma*.`;
  }
  return best.answer;
}

chatForm.addEventListener("submit", (e)=>{
  e.preventDefault();
  const txt = chatText.value.trim();
  if(!txt) return;
  addMsg(txt, "user");
  chatText.value = "";
  // Simulate typing delay
  setTimeout(()=>{
    addMsg(matchAnswer(txt), "ai");
  }, 300);
});

/* ========= Flashcards Logic ========= */
let idx = 0;
const front = $("#flashFront");
const back  = $("#flashBack");
const card  = $("#flashCard");
const idxSpan = $("#cardIndex");
const totalSpan = $("#cardTotal");
totalSpan.textContent = FLASHCARDS.length;

function renderCard(){
  const {q,a} = FLASHCARDS[idx];
  front.textContent = q;
  back.textContent  = a;
  idxSpan.textContent = (idx+1);
}
renderCard();

$("#flipCard").addEventListener("click", ()=> card.classList.toggle("flipped"));
card.addEventListener("click", ()=> card.classList.toggle("flipped"));
$("#prevCard").addEventListener("click", ()=>{
  idx = (idx - 1 + FLASHCARDS.length) % FLASHCARDS.length;
  card.classList.remove("flipped"); renderCard();
});
$("#nextCard").addEventListener("click", ()=>{
  idx = (idx + 1) % FLASHCARDS.length;
  card.classList.remove("flipped"); renderCard();
});
$("#shuffleDeck").addEventListener("click", ()=>{
  for(let i=FLASHCARDS.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [FLASHCARDS[i],FLASHCARDS[j]]=[FLASHCARDS[j],FLASHCARDS[i]];
  }
  idx=0; card.classList.remove("flipped"); renderCard();
});

/* ========= Quiz Logic ========= */
const quizArea = $("#quizArea");
let quizScore = 0, asked = 0;

function drawQuiz(){
  quizArea.innerHTML = "";
  quizScore = 0; asked = 0;
  const focus = focusSel.value;
  // mix 5 items (biased to focus area if any)
  const pool = QUIZ.slice();
  // Simple shuffle
  for(let i=pool.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [pool[i],pool[j]]=[pool[j],pool[i]];
  }
  pool.slice(0,5).forEach((it, qi)=>{
    const wrap = document.createElement("div");
    wrap.className = "q-block";
    const title = document.createElement("div");
    title.className = "q-title";
    title.textContent = `${qi+1}. ${it.q}`;
    const opts = document.createElement("div");
    opts.className = "opts";

    it.options.forEach((o, oi)=>{
      const b = document.createElement("button");
      b.type = "button";
      b.className = "opt";
      b.textContent = o;
      b.addEventListener("click", ()=>{
        if(b.dataset.locked) return;
        [...opts.children].forEach(x=>x.dataset.locked=true);
        if(oi===it.answer){ b.classList.add("correct"); quizScore++; }
        else { b.classList.add("wrong"); opts.children[it.answer].classList.add("correct"); }
        explain.classList.remove("hidden");
        score.textContent = `Score: ${quizScore}/${++asked}`;
      });
      opts.appendChild(b);
    });

    const explain = document.createElement("div");
    explain.className = "explain hidden";
    explain.textContent = it.why;

    wrap.appendChild(title);
    wrap.appendChild(opts);
    wrap.appendChild(explain);
    quizArea.appendChild(wrap);
  });
  const score = document.createElement("div");
  score.className = "score";
  score.style.marginTop = "8px";
  score.textContent = "Score: 0/0";
  quizArea.appendChild(score);
}
$("#newQuiz").addEventListener("click", drawQuiz);

/* ========= Cases Logic ========= */
const caseArea = $("#caseArea");
function drawCase(){
  const c = CASES[Math.floor(Math.random()*CASES.length)];
  caseArea.innerHTML = "";

  const stem = el("case-card", c.stem);
  const hintBox = el("hint hidden", "");
  const hintText = document.createElement("div");
  hintText.id="hintText";
  hintBox.appendChild(hintText);

  const btns = document.createElement("div");
  btns.style.display="flex"; btns.style.gap="8px";

  let step = 0;
  const hintBtn = button("Show Hint", ()=>{
    if(step < c.hints.length){
      hintBox.classList.remove("hidden");
      hintText.textContent = "Hint: " + c.hints[step++];
    } else {
      hintText.textContent = "No more hints.";
    }
  });
  const answerBtn = button("Reveal Answer", ()=>{
    caseArea.appendChild(el("case-card", `Answer: ${c.answer}`));
  });
  const pearlBtn = button("Key Learning", ()=>{
    caseArea.appendChild(el("hint", `Pearl: ${c.pearl}`));
  });

  btns.append(hintBtn, answerBtn, pearlBtn);
  caseArea.append(stem, btns, hintBox);
}
$("#newCase").addEventListener("click", drawCase);

function el(cls, html){ const d=document.createElement("div"); d.className=cls; d.innerHTML=html; return d; }
function button(text, on){ const b=document.createElement("button"); b.className="btn ghost"; b.textContent=text; b.addEventListener("click", on); return b; }

/* ========= Reset ========= */
$("#resetBtn").addEventListener("click", ()=>{
  chatLog.innerHTML = '<div class="msg ai">Session cleared. What would you like to study?</div>';
  idx=0; renderCard(); card.classList.remove("flipped");
  quizArea.innerHTML = '<p class="muted">Press “New Quiz” to begin.</p>';
  caseArea.innerHTML = '<p class="muted">Click “New Case” for a random vignette with hints.</p>';
});

/* ========= Keyboard niceties ========= */
chatText.addEventListener("keydown", (e)=>{
  if(e.key==="Enter" && e.metaKey){ chatForm.requestSubmit(); }
});
