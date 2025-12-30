const stats = [
  {
    label: "Part IVA class action machinery",
    value: "49 years",
    note: "Federal Court of Australia Act s33C (1976–2025)",
  },
  {
    label: "IGOC guardianship estates",
    value: "79 years",
    note: "Uniform statutory trusts (1946–2025)",
  },
  {
    label: "Aggregated incapacity precedents",
    value: "179 years",
    note: "State estate/guardianship from 1846",
  },
  {
    label: "Reported IGOC class filings",
    value: "0",
    note: "Silence highlights systemic omission",
  },
];

const commonIssues = [
  "Failure to account for ward estates on termination of guardianship",
  "Failure to return or transfer the estate at majority",
  "Treatment of surplus under equitable principles (cf. Amerind [2019])",
  "Systemic breach of fiduciary duties mirroring natural guardianship",
];

const timelineData = [
  {
    year: 1846,
    title: "Early protective estate precedents",
    desc: "Colonial-era incapacity and estate aggregation practices establish fiduciary duties to account and return property.",
    tag: "Precedent",
  },
  {
    year: 1946,
    title: "Immigration (Guardianship of Children) Act (Cth)",
    desc: "Creates automatic guardianship over the person and estate of certain non-citizen children; duties mirror natural guardians.",
    tag: "Statute",
  },
  {
    year: 1976,
    title: "Federal Court of Australia Act – Part IVA",
    desc: "Representative proceedings machinery (s33C) enables class actions for 7+ persons with common issues against the same respondent.",
    tag: "Procedure",
  },
  {
    year: 2011,
    title: "Plaintiff M70/2011 (HCA)",
    desc: "Affirms protective duties under IGOC, underscoring Commonwealth obligations toward unaccompanied children.",
    tag: "Case",
  },
  {
    year: 2015,
    title: "CPCF v Minister for Immigration (HCA)",
    desc: "Systemic liability context for detention operations; illustrates Commonwealth exposure to class-scale breaches.",
    tag: "Case",
  },
  {
    year: 2019,
    title: "Carter Holt Harvey v Commonwealth (Amerind)",
    desc: "Clarifies treatment of trust surplus; informs equitable distribution once wards' estates are accounted.",
    tag: "Case",
  },
  {
    year: 2024,
    title: "ABS Perinatal methodology update",
    desc: "Highlights dual streams and category mixing in vital records—a parallel to guardianship estate aggregation and silence.",
    tag: "Analogy",
  },
  {
    year: 2025,
    title: "Class visibility",
    desc: "No reported IGOC class filings; the absence itself evidences systemic non-accounting despite mature Part IVA machinery.",
    tag: "Signal",
  },
];

const timelineFilters = ["Statute", "Procedure", "Case", "Precedent", "Analogy", "Signal"];

const steps = [
  {
    title: "Identify a representative plaintiff",
    desc: "Adult former IGOC ward with unreconciled estate; confirm arrival as minor and majority without accounting or transfer.",
  },
  {
    title: "Map common issues (s33C & s33H)",
    desc: "Breach of fiduciary duty to account, failure to return estates, and treatment of surplus; same respondent (Commonwealth/Minister).",
  },
  {
    title: "Draft originating application & statement of claim",
    desc: "Plead class definition, common questions, and relief (account, equitable compensation, distribution pathway).",
  },
  {
    title: "Seek orders for opt-out notice (s33J)",
    desc: "Propose communication channels to reach former wards (refugee cohorts, migration records, UNHCR intakes).",
  },
  {
    title: "Discovery & data extraction",
    desc: "Guardianship ledgers, migration files, and estate accountings across decades; reconcile with arrivals and majority dates.",
  },
  {
    title: "Account, quantify, distribute",
    desc: "Apply equitable accounting (including Amerind surplus logic); propose distribution protocol with independent oversight.",
  },
];

const checklist = [
  "7+ persons with claims against the same respondent (Commonwealth/Minister for Home Affairs)",
  "Rights arise out of the same, similar, or related circumstances (uniform statutory guardianship over estates)",
  "Common questions of law or fact (accounting, return of estate, surplus treatment)",
  "Representative plaintiff with claim typical of the class",
];

const references = [
  {
    label: "Federal Court of Australia Act 1976 (Cth) Part IVA",
    url: "https://www.legislation.gov.au/Series/C2004A01526",
  },
  {
    label: "Immigration (Guardianship of Children) Act 1946 (Cth) s6",
    url: "https://www.legislation.gov.au/Series/C1946A00006",
  },
  {
    label: "Plaintiff M70/2011 v Minister for Immigration [2011] HCA 32",
    url: "https://eresources.hcourt.gov.au/showCase/2011/HCA/32",
  },
  {
    label: "CPCF v Minister for Immigration [2015] HCA 1",
    url: "https://eresources.hcourt.gov.au/showCase/2015/HCA/1",
  },
  {
    label: "Carter Holt Harvey v Commonwealth (Amerind) [2019] HCA 20",
    url: "https://eresources.hcourt.gov.au/showCase/2019/HCA/20",
  },
];

const patternRows = [
  {
    pattern: "Multi-recording",
    birth: "DEL + BIR + linkage IDs for one birth; validation overrides; dual ledgers (health vs civil).",
    estates: "Individual estates + control accounts; general vs trust ledgers; monthly reconciliation of patient/ward funds.",
  },
  {
    pattern: "Category mixing",
    birth: "Terminations embedded in perinatal datasets (18–27%); stillbirth dual entries.",
    estates: "Unclaimed or small estates pooled into funds (e.g., Samaritan/General); requires unmixing at accounting.",
  },
  {
    pattern: "Dual streams",
    birth: "Health notifications (MNS/BN7) vs civil registration (RBDM); birth/death for stillbirths.",
    estates: "Person vs estate; protective vs general fund ledgers; IGOC guardian vs Ministerial delegate roles.",
  },
  {
    pattern: "Monitoring",
    birth: "48-hour child health notification and welfare follow-up.",
    estates: "Guardianship oversight, consent rules, and fiduciary auditing; absence of post-majority discharge.",
  },
  {
    pattern: "Pre/post shifts & silence",
    birth: "Pre/post-2024 abortion exclusion; pre/post-1990 completeness changes.",
    estates: "Pre/post-1990 accrual in trust accounting; persistent silence on estate return post-majority.",
  },
];

const silenceFacts = [
  {
    title: "No reported IGOC class filings",
    body: "Zero filings over 49 years of Part IVA despite uniform guardianship duties—silence evidences a systemic gap, not absence of duty.",
  },
  {
    title: "Commonwealth as single respondent",
    body: "Centralized guardianship (Minister) satisfies s33C aggregation with minimal complexity in respondent alignment.",
  },
  {
    title: "Data already exists",
    body: "Migration/guardianship records plus finance ledgers enable reconstruction of estates; discovery is tractable once ordered.",
  },
  {
    title: "Uniform duties",
    body: "Statutory guardian duties mirror natural guardians—account, preserve, return—creating identical fiduciary baselines.",
  },
  {
    title: "Surplus treatment is settled",
    body: "Amerind (2019) clarifies surplus handling; once estates are accounted, distribution principles are known.",
  },
  {
    title: "Opt-out architecture is ready",
    body: "Part IVA notice machinery (s33J) forms the class automatically; reach can leverage historic arrival and UNHCR records.",
  },
];

const briefText = `THE CLASS: SYSTEMIC REMEDY FOR UNACCOUNTED GUARDIANSHIP ESTATES

What it is: Part IVA representative proceeding (s33C) on behalf of every non-citizen child who arrived since 1946 under IGOC and reached majority without a full accounting/return of their "estate in Australia" (s6 IGOC).

Why it meets s33C: same respondent (Commonwealth/Minister), uniform statutory trust, common questions (accounting, return of estate, surplus treatment), 7+ members easily satisfied.

Remedy sought: systemic accounting, equitable compensation, and distribution of surplus (Amerind 2019 logic) after reconciliation.

Pathway: (1) Representative plaintiff (adult former ward with unreconciled estate); (2) Statement of claim with common issues (s33H); (3) Opt-out notice (s33J); (4) Discovery of guardianship ledgers/migration files; (5) Accounting and distribution protocol under Court supervision.

Signals from silence: 49 years of Part IVA with 0 IGOC filings; 79 years of uniform guardianship duties; data is centralised with the Commonwealth.

Key references: FCAA 1976 Part IVA; IGOC Act 1946 s6; Plaintiff M70/2011 (HCA); CPCF 2015 (HCA); Carter Holt Harvey (Amerind) 2019 (HCA).
`;

const statsContainer = document.querySelector(".stats");
const commonIssuesContainer = document.getElementById("common-issues");
const timelineContainer = document.getElementById("timeline");
const filterContainer = document.getElementById("timeline-filters");
const searchInput = document.getElementById("timeline-search");
const stepsList = document.getElementById("action-steps");
const checklistList = document.getElementById("s33c-checklist");
const refsList = document.getElementById("reference-list");
const patternTable = document.getElementById("pattern-table");
const condenseToggle = document.getElementById("condense-patterns");
const silenceGrid = document.getElementById("silence-facts");
const briefEl = document.getElementById("brief-text");
const copyButtons = [
  document.getElementById("copy-brief"),
  document.getElementById("copy-brief-bottom"),
];
const copyStatus = document.querySelector(".copy-status");
const scrollToAction = document.getElementById("scroll-to-action");

function renderStats() {
  statsContainer.innerHTML = stats
    .map(
      (stat) => `
        <article class="stat-card" role="listitem">
          <strong>${stat.value}</strong>
          <div>${stat.label}</div>
          <small>${stat.note}</small>
        </article>
      `
    )
    .join("");
}

function renderPills() {
  commonIssuesContainer.innerHTML = commonIssues
    .map((issue) => `<span class="pill">${issue}</span>`)
    .join("");
}

let activeFilter = "All";

function renderFilters() {
  const chips = ["All", ...timelineFilters]
    .map(
      (f) => `
        <button class="chip ${activeFilter === f ? "is-active" : ""}" data-filter="${f}">
          ${f}
        </button>
      `
    )
    .join("");
  filterContainer.innerHTML = chips;
}

function renderTimeline() {
  const query = searchInput.value.toLowerCase();
  const filtered = timelineData.filter((item) => {
    const matchesFilter = activeFilter === "All" || item.tag === activeFilter;
    const matchesSearch =
      item.title.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });

  timelineContainer.innerHTML = filtered
    .map(
      (item) => `
        <article class="timeline-item">
          <div class="timeline-year">${item.year}</div>
          <div>
            <h3 class="timeline-title">${item.title}</h3>
            <p class="timeline-body">${item.desc}</p>
          </div>
          <div class="timeline-tag">${item.tag}</div>
        </article>
      `
    )
    .join("");
}

function renderSteps() {
  stepsList.innerHTML = steps
    .map(
      (step, index) => `
        <li class="step">
          <p class="step-title">${index + 1}. ${step.title}</p>
          <p class="step-desc">${step.desc}</p>
        </li>
      `
    )
    .join("");
}

function renderChecklist() {
  checklistList.innerHTML = checklist
    .map((item) => `
      <li>
        <span class="marker">✔</span>
        <span>${item}</span>
      </li>
    `)
    .join("");
}

function renderRefs() {
  refsList.innerHTML = references
    .map((ref) => `
      <li><a href="${ref.url}" target="_blank" rel="noreferrer">${ref.label}</a></li>
    `)
    .join("");
}

function renderPatterns(condensed = false) {
  patternTable.innerHTML = patternRows
    .map(
      (row) => `
        <div class="pattern-row">
          <h3>${row.pattern}</h3>
          <div class="pattern-cell">${condensed ? shorten(row.birth) : row.birth}</div>
          <div class="pattern-cell">${condensed ? shorten(row.estates) : row.estates}</div>
        </div>
      `
    )
    .join("");
}

function renderSilenceFacts() {
  silenceGrid.innerHTML = silenceFacts
    .map(
      (fact) => `
        <article class="card">
          <h3>${fact.title}</h3>
          <p>${fact.body}</p>
        </article>
      `
    )
    .join("");
}

function shorten(text) {
  const limit = 160;
  if (text.length <= limit) return text;
  const idx = text.lastIndexOf(" ", limit);
  return `${text.slice(0, idx > 0 ? idx : limit)}…`;
}

function attachCopyHandlers() {
  copyButtons.forEach((btn) => {
    btn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(briefText.trim());
        if (copyStatus) {
          copyStatus.textContent = "Copied to clipboard";
          setTimeout(() => (copyStatus.textContent = ""), 1600);
        }
      } catch (err) {
        if (copyStatus) {
          copyStatus.textContent = "Clipboard unavailable";
          setTimeout(() => (copyStatus.textContent = ""), 1600);
        }
      }
    });
  });
}

function wireFilters() {
  filterContainer.addEventListener("click", (e) => {
    const target = e.target;
    if (target instanceof HTMLButtonElement && target.dataset.filter) {
      activeFilter = target.dataset.filter;
      renderFilters();
      renderTimeline();
    }
  });
}

function wireSearch() {
  searchInput.addEventListener("input", () => renderTimeline());
}

function wireCondense() {
  condenseToggle.addEventListener("change", (e) => {
    renderPatterns(e.target.checked);
  });
}

function wireSilenceToggle() {
  const button = document.getElementById("toggle-silence");
  button.addEventListener("click", () => {
    const hidden = silenceGrid.hasAttribute("hidden");
    if (hidden) {
      silenceGrid.removeAttribute("hidden");
      button.textContent = "Hide details";
    } else {
      silenceGrid.setAttribute("hidden", "true");
      button.textContent = "Show details";
    }
  });
}

function wireScroll() {
  scrollToAction.addEventListener("click", () => {
    document.getElementById("action").scrollIntoView({ behavior: "smooth" });
  });
}

function initBrief() {
  briefEl.textContent = briefText.trim();
}

function init() {
  renderStats();
  renderPills();
  renderFilters();
  renderTimeline();
  renderSteps();
  renderChecklist();
  renderRefs();
  renderPatterns();
  renderSilenceFacts();
  initBrief();
  attachCopyHandlers();
  wireFilters();
  wireSearch();
  wireCondense();
  wireSilenceToggle();
  wireScroll();
}

init();
