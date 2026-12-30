const projects = [
  {
    id: "sinchan",
    category: "web",
    categoryLabel: "Full Stack & GIS",
    theme: { color: "#0f766e", soft: "#f0fdfa", border: "#99f6e4" },
    image: "assets/sinchan-login.png",
    fit: "cover",
    title: "Sinchan & Khatavani Platform",
    tagline: "Irrigation Billing, Farmer Search & GIS Mapping Web System",
    shortDesc:
      "Production irrigation billing & GIS platform with QR UPI bills, Excel/PDF exports, and SQL Server.",
    overview:
      "An enterprise irrigation management and billing platform built for Active Software and Consultancy Research Pvt. Ltd. It decodes 17-digit farmer registrations, tracks season-based water billing, and visualizes canals/lands on an interactive GIS map.",
    kpis: [
      { val: "QR UPI", lbl: "Instant Billing" },
      { val: "GIS Map", lbl: "Leaflet.js" },
      { val: "PDF / XLSX", lbl: "Auto Reports" }
    ],
    screens: [
      { title: "Farmer & Land Search", desc: "Decode 17-digit registration IDs and look up farmer khata & season records." },
      { title: "GIS Canal Map View", desc: "Interactive Leaflet.js map with canal layers, turf calculations, and village boundaries." },
      { title: "Payment & QR UPI Receipt", desc: "Supports cash, cheque, and online payments with QR UPI codes and barcodes." },
      { title: "Reports & Caching", desc: "Generates Excel/PDF reports (XLSX, PDFKit, Puppeteer) backed by SQL Server indexes & TTL cache." }
    ],
    features: [
      "Built REST APIs and views using Node.js, Express.js, EJS, React, and Leaflet.js.",
      "Implemented payment-proof tracking, barcode generation, and automated Excel/PDF exports.",
      "Migrated hardcoded production SQL Server credentials to environment variables (dotenv)."
    ],
    tech: ["Node.js", "Express.js", "React.js", "EJS", "Leaflet.js", "Chart.js", "SQL Server", "SQLite"],
    highlights:
      "Powers live irrigation billing, payment-proof tracking, and GIS mapping workflows across multiple villages and seasons."
  },
  {
    id: "audumbar-visit",
    category: "android",
    categoryLabel: "Android (Java)",
    theme: { color: "#b45309", soft: "#fffbeb", border: "#fde68a" },
    image: "assets/audumbar-visit-logo.png",
    fit: "logo",
    title: "Audumbar Visit Tracker",
    tagline: "Engineer Field-Visit & Live GPS Tracking Android App",
    shortDesc:
      "Native Java Android app for field engineers to log visits, check-in on-site, and show a live GPS map.",
    overview:
      "A field-force management Android app where engineers record client assignments, company details, inquiries, and on-site check-outs while managers view live GPS locations.",
    kpis: [
      { val: "Live GPS", lbl: "Google Maps" },
      { val: "WorkManager", lbl: "Daily Summary" },
      { val: "SQL Sync", lbl: "Server + Local" }
    ],
    screens: [
      { title: "Engineer Check-In Screen", desc: "Record assignment, company details, inquiry notes, and GPS-tagged on-site check-out." },
      { title: "Manager Live Map", desc: "Real-time map of active field engineers powered by Google Maps & Location Services." },
      { title: "Daily Summary Scheduler", desc: "WorkManager automatically compiles daily visit summaries and sends SMTP email/SMS alerts." },
      { title: "Remote DB Sync", desc: "Stores offline data in SQLite and syncs to remote SQL Server and MySQL databases." }
    ],
    features: [
      "Integrated Google Maps and Location Services for live engineer location tracking.",
      "Scheduled automated daily summaries using Android WorkManager and background email dispatch.",
      "Built local SQLite persistence with remote synchronization to SQL Server and MySQL."
    ],
    tech: ["Java", "Android SDK", "SQLite", "Google Maps", "WorkManager", "SQL Server", "MySQL"],
    highlights:
      "Replaced manual visit logs with real-time GPS check-ins and automated daily manager summaries."
  },
  {
    id: "audumbar-job",
    category: "android",
    categoryLabel: "Android (Java)",
    theme: { color: "#475569", soft: "#f8fafc", border: "#cbd5e1" },
    image: "assets/audumbar-job-logo.png",
    fit: "logo",
    title: "Audumbar Job Tracker",
    tagline: "Job-Work Parts Receipt, Dispatch & Invoice OCR App",
    shortDesc:
      "Piece-level receipt, dispatch, and return tracking app with invoice OCR scanning and PDF reports.",
    overview:
      "A native Java Android app for dispatch and job-work teams to track piece-level inventory movement across master data and role-based user accounts.",
    kpis: [
      { val: "Piece-Level", lbl: "Dispatch Track" },
      { val: "OCR Scan", lbl: "Invoice Entry" },
      { val: "PDF Export", lbl: "Job Reports" }
    ],
    screens: [
      { title: "Role-Based Login & Master Data", desc: "Separate workflows for dispatch teams, supervisors, and master part catalogs." },
      { title: "Receipt & Dispatch Entry", desc: "Log piece-level inward receipt, outward dispatch, and return quantities." },
      { title: "Invoice OCR Capture", desc: "Scan physical invoices using built-in OCR (InvoiceOCR) to speed up billing entry." },
      { title: "PDF Report & REST Sync", desc: "Generate formatted PDF job reports and sync records via REST APIs." }
    ],
    features: [
      "Implemented piece-level receipt, dispatch, and return workflows with role-based access.",
      "Built invoice OCR scanning and image capture to reduce manual data-entry errors.",
      "Added automated PDF job/invoice report generation and REST API synchronization."
    ],
    tech: ["Java", "Android SDK", "SQLite", "REST APIs", "PDF Generation", "SQL"],
    highlights:
      "Streamlined dispatch accountability from raw part receipt to final invoiced delivery."
  },
  {
    id: "mi-shetkari",
    category: "android",
    categoryLabel: "Android (Marathi)",
    theme: { color: "#15803d", soft: "#f0fdf4", border: "#bbf7d0" },
    image: "assets/mi-shetkari-farm.jpg",
    fit: "cover",
    title: "Mi Shetkari (मी शेतकरी)",
    tagline: "Marathi Farmer Services Android App connected to Sinchan API",
    shortDesc:
      "Marathi Android app for farmers to check bills, search 17-digit accounts, and submit water requests.",
    overview:
      "A citizen-facing native Java Android app in Marathi so farmers can check their irrigation accounts, view billing history, and submit water applications or complaints from their phones.",
    kpis: [
      { val: "Marathi UI", lbl: "Farmer First" },
      { val: "17-Digit", lbl: "Account Lookup" },
      { val: "CSV Fallback", lbl: "Low-Network" }
    ],
    screens: [
      { title: "Village & Account Search", desc: "Search by farmer name or 17-digit registration number in Marathi." },
      { title: "Billing History Dashboard", desc: "View season-wise irrigation bills and payment status via Sinchan REST API." },
      { title: "Water Application & Complaints", desc: "Submit new water requests and track complaint status with background API calls." },
      { title: "Offline CSV Fallback", desc: "Falls back to local CSV data when rural mobile connectivity drops." }
    ],
    features: [
      "Connected to the Sinchan Node.js/Express REST API for organization, village, and farmer lookup.",
      "Supported search by farmer name or 17-digit registration number with full billing history.",
      "Added water-application and complaint submission flows with offline CSV fallback."
    ],
    tech: ["Java", "Android SDK", "Sinchan REST API", "SQL Server (Backend)", "CSV Offline Fallback"],
    highlights:
      "Made irrigation billing and complaint tracking accessible in Marathi even under unreliable rural connectivity."
  },
  {
    id: "water-society",
    category: "android",
    categoryLabel: "Android (Offline)",
    theme: { color: "#0e7490", soft: "#ecfeff", border: "#a5f3fc" },
    image: "assets/water-bg.jpg",
    fit: "cover",
    title: "Water Society App (पाणी वापर संस्था)",
    tagline: "100% Offline Marathi Water User Association Management App",
    shortDesc:
      "Zero-server offline Marathi Android app with bundled SQLite database managing 45+ Water User Associations.",
    overview:
      "A 100% offline-first Marathi Android app built for Water User Association (WUA) members to check societies, canals, villages, member details, and billing status without internet.",
    kpis: [
      { val: "100%", lbl: "Offline SQLite" },
      { val: "45+ WUAs", lbl: "Pre-Loaded" },
      { val: "Zero Server", lbl: "Instant Use" }
    ],
    screens: [
      { title: "Offline Login Screen", desc: "Instant local authentication with zero network or backend setup required." },
      { title: "WUA Society Directory", desc: "Browse 45+ Water User Associations with canal name, outlet no., and coordinates." },
      { title: "Member & Village Records", desc: "Inspect zone-wise farmer/committee records from the wuasadasya SQLite table." },
      { title: "Bundled SQLite Engine", desc: "Pre-packaged sinchan.db generated using Python import scripts." }
    ],
    features: [
      "Bundled an in-app SQLite database (sinchan.db) with relational wua and wuasadasya tables.",
      "Included canal, outlet, latitude/longitude, president/secretary contacts, and zone-wise member details in Marathi.",
      "Designed for instant install-and-use with zero external server dependency."
    ],
    tech: ["Java", "Android SDK", "SQLite", "Python (DB Scripts)", "XML"],
    highlights:
      "Pre-loaded with 45+ WUA societies and member datasets, running 100% offline in rural areas."
  },
  {
    id: "bridge-design",
    category: "android",
    categoryLabel: "Android (Engineering)",
    theme: { color: "#78350f", soft: "#fef3c7", border: "#fcd34d" },
    image: "assets/bridge-plan.png",
    fit: "logo",
    title: "Bridge Design & Strip Analysis",
    tagline: "RCC Slab & Causeway Sizing with PDF & DXF CAD Export",
    shortDesc:
      "Java Android app for bridge dimensions, strip load analysis, reinforcement sizing, and PDF/DXF CAD export.",
    overview:
      "A civil-engineering Android utility for entering RCC Solid Slab and Submersible Causeway dimensions, running preliminary 1m-strip elastic analysis, and exporting schematic PDF/DXF files.",
    kpis: [
      { val: "wL²/8", lbl: "Strip Analysis" },
      { val: "DXF CAD", lbl: "mm-Unit Plan" },
      { val: "PDF Report", lbl: "Multi-Page" }
    ],
    screens: [
      { title: "Bridge Dimensions & Type", desc: "Configure RCC Solid Slab or Submersible Causeway width, span, and schedule rows." },
      { title: "Trial Flexural Sizing", desc: "Computes steel area As = MEd / (fyd × z) and rounds trial bar spacing." },
      { title: "Preliminary Strip Analysis", desc: "Calculates self-weight, total load, bending moment (wL²/8), and shear (wL/2)." },
      { title: "PDF & DXF CAD Export", desc: "Saves project in SQLite and exports multi-page PDF reports or millimeter DXF CAD plans." }
    ],
    features: [
      "Built trial flexural reinforcement sizing with unit conversions and spacing rounding.",
      "Implemented preliminary simply-supported strip analysis with unit-tested math (StripAnalysisTest).",
      "Exported multi-page PDF reports and millimeter-unit DXF CAD plans via Android file picker."
    ],
    tech: ["Java", "Android SDK", "SQLite", "PDF Export", "DXF CAD Export"],
    highlights:
      "Bridges mobile engineering calculations with ready-to-inspect PDF schedules and DXF schematic drawings."
  },
  {
    id: "gps-student",
    category: "android",
    categoryLabel: "Android (Java)",
    theme: { color: "#6d28d9", soft: "#f5f3ff", border: "#ddd6fe" },
    image: "assets/gps-logo.jpg",
    fit: "logo",
    title: "GPS Student Manager",
    tagline: "Material Design 3 Directory for 1,717+ Student Records",
    shortDesc:
      "Java Android app with batch browsing, work-type filters, direct calling, and Python-imported SQLite DB.",
    overview:
      "A Material Design 3 student and alumni directory Android app built to organize batch-wise records, search by name, filter by profession, and place direct phone calls.",
    kpis: [
      { val: "1,717", lbl: "Student Records" },
      { val: "MD3 UI", lbl: "Card Layout" },
      { val: "1-Tap Call", lbl: "Direct Dial" }
    ],
    screens: [
      { title: "Login & Batch Overview", desc: "Secure login leading to year-wise batch cards with student counts." },
      { title: "Name & Work Filter", desc: "Instant search by student name and dropdown filter by profession (Engineer, Doctor, etc.)." },
      { title: "Student List & Direct Call", desc: "Scrollable Material Design 3 cards with green one-tap call buttons." },
      { title: "Full Profile Screen", desc: "Displays student photo, batch, address, and contact details from gps.db." }
    ],
    features: [
      "Imported 1,717 student records and photos from Excel into SQLite (gps.db) using Python.",
      "Built secure login, batch cards, name search, profession filters, and one-tap calling.",
      "Designed responsive Material Design 3 layouts with profile photo and detail screens."
    ],
    tech: ["Java", "Android SDK", "SQLite", "Python", "Material Design 3"],
    highlights:
      "Manages 1,717 pre-populated student profiles locally with fast search and filtering."
  },
  {
    id: "sentinel",
    category: "ml",
    categoryLabel: "ML & Full Stack",
    theme: { color: "#be123c", soft: "#fff1f2", border: "#fecdd3" },
    image: "assets/sentinel-hacker.jpg",
    fit: "cover",
    title: "Sentinel – Payment Fraud Detection",
    tagline: "Real-Time Transaction Monitoring & Risk Scoring Dashboard",
    shortDesc:
      "React/TypeScript fraud dashboard streaming transactions, scoring risk with anomaly detection, and routing alerts.",
    overview:
      "A full-stack fraud analytics dashboard built to monitor online payment streams, compute risk scores from engineered features, and route suspicious transactions to analysts.",
    kpis: [
      { val: "Real-Time", lbl: "Tx Stream" },
      { val: "Risk Score", lbl: "Anomaly Engine" },
      { val: "Alert Triage", lbl: "Analyst Queue" }
    ],
    screens: [
      { title: "Live Transaction Stream", desc: "Real-time React + TypeScript table showing incoming payment events." },
      { title: "Feature & Anomaly Scoring", desc: "Node.js + Python pipeline scores transaction risk using engineered features." },
      { title: "Analyst Alert Routing", desc: "Flags high-risk transactions and routes them into a review queue." }
    ],
    features: [
      "Built a live React + TypeScript monitoring dashboard to inspect incoming transaction streams.",
      "Integrated Node.js and Python scoring pipelines for anomaly detection.",
      "Implemented alert routing and triage views for fast analyst action."
    ],
    tech: ["React.js", "TypeScript", "Node.js", "Python"],
    highlights:
      "Combines real-time UI visibility with automated anomaly scoring for faster fraud triage."
  },
  {
    id: "bloodbridge",
    category: "web",
    categoryLabel: "Full Stack Web",
    theme: { color: "#dc2626", soft: "#fef2f2", border: "#fecaca" },
    image: "assets/blood-bridge.jpg",
    fit: "cover",
    title: "BloodBridge – Blood Supply Platform",
    tagline: "Live Coordination Between Hospitals, Blood Banks & Donors",
    shortDesc:
      "React/TypeScript coordination platform with role-based dashboards, real-time sync, and emergency triage.",
    overview:
      "A web platform connecting hospitals, blood banks, and voluntary donors during critical shortages through role-specific workflows and live request tracking.",
    kpis: [
      { val: "3 Roles", lbl: "Hospital/Bank/Donor" },
      { val: "Live Sync", lbl: "Request Status" },
      { val: "Emergency", lbl: "Triage Flow" }
    ],
    screens: [
      { title: "Role-Based Dashboards", desc: "Dedicated views for hospitals, blood banks, and registered donors." },
      { title: "Emergency Request Triage", desc: "Create and prioritize urgent blood-group requests in real time." },
      { title: "Donor Matching & Fulfillment", desc: "Track available stock and coordinate rapid donor responses." }
    ],
    features: [
      "Built role-based dashboards tailored for hospitals, blood banks, and donors in React and TypeScript.",
      "Implemented real-time request status updates and emergency blood-request triage workflows.",
      "Focused on clean, accessible UI for rapid coordination during urgent medical needs."
    ],
    tech: ["React.js", "TypeScript", "HTML5", "CSS3"],
    highlights:
      "Centralizes emergency blood requests and donor availability into a single live interface."
  },
  {
    id: "pumpkin-ml",
    category: "ml",
    categoryLabel: "ML & Web App",
    theme: { color: "#c2410c", soft: "#fff7ed", border: "#fed7aa" },
    image: "assets/pumpkin-seed.jpg",
    fit: "cover",
    title: "Pumpkin Seed Variety Classifier",
    tagline: "Morphological Seed Classification with Explainable Insights",
    shortDesc:
      "React + Node.js + Python web app classifying pumpkin seed varieties from 12 measurements with confidence scores.",
    overview:
      "An interactive ML web app that accepts 12 morphological seed measurements and predicts the seed variety with confidence scores and feature insights.",
    kpis: [
      { val: "12 Inputs", lbl: "Morphology" },
      { val: "Confidence", lbl: "Score Output" },
      { val: "Explainable", lbl: "Feature Insights" }
    ],
    screens: [
      { title: "Measurement Input Form", desc: "Clean React + TypeScript form for 12 morphological seed parameters." },
      { title: "API & Python Inference", desc: "Node.js/Express.js routes forward inputs to the Python classification service." },
      { title: "Prediction & Feature Insights", desc: "Displays predicted seed variety, confidence score, and key contributing features." }
    ],
    features: [
      "Built a responsive React + TypeScript frontend for entering seed measurements.",
      "Connected Node.js/Express.js API routes to a Python classification backend.",
      "Added explainable feature insights showing which measurements drove the prediction."
    ],
    tech: ["React.js", "TypeScript", "Node.js", "Express.js", "Python"],
    highlights:
      "Turns raw agricultural measurements into instant, interpretable classification results."
  }
];

// Typing Animation
const roles = [
  "Full Stack Web Platforms",
  "Native Java Android Apps",
  "REST APIs & SQL Databases",
  "GIS & Automated Reporting Tools"
];
let roleIdx = 0;
let charIdx = 0;
let isDeleting = false;
const typingEl = document.getElementById("typing-role");

function typeLoop() {
  const current = roles[roleIdx];
  typingEl.textContent = current.slice(0, charIdx);

  if (!isDeleting && charIdx < current.length) {
    charIdx++;
    setTimeout(typeLoop, 65);
  } else if (isDeleting && charIdx > 0) {
    charIdx--;
    setTimeout(typeLoop, 35);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) {
      roleIdx = (roleIdx + 1) % roles.length;
    }
    setTimeout(typeLoop, isDeleting ? 1300 : 350);
  }
}
typeLoop();

// Scroll Reveal & Stat Counters
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        entry.target.querySelectorAll("[data-count]").forEach(animateCounter);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

function animateCounter(el) {
  if (el.dataset.done) return;
  el.dataset.done = "1";
  const target = Number(el.dataset.count);
  let current = 0;
  const stepTime = Math.max(40, Math.floor(700 / target));
  const timer = setInterval(() => {
    current++;
    el.textContent = current;
    if (current >= target) clearInterval(timer);
  }, stepTime);
}

// Render Projects Grid
const gridEl = document.getElementById("projects-grid");
let currentModalList = projects;
let currentModalIndex = 0;
let lastTriggerEl = null;

function renderProjects(filter = "all") {
  currentModalList =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  gridEl.innerHTML = "";
  currentModalList.forEach((proj, idx) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.style.animationDelay = `${idx * 0.05}s`;
    if (proj.theme) {
      card.style.setProperty("--p-color", proj.theme.color);
      card.style.setProperty("--p-soft", proj.theme.soft);
      card.style.setProperty("--p-border", proj.theme.border);
    }
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Open App Dashboard for ${proj.title}`);

    const thumbClass = proj.image
      ? proj.fit === "logo"
        ? "card-thumb is-logo"
        : "card-thumb"
      : "card-thumb is-placeholder";

    const thumbContent = proj.image
      ? `<img src="${proj.image}" alt="${proj.title} preview" loading="lazy" />`
      : `<div class="thumb-placeholder">
           <span class="tp-initials">${proj.initials || proj.title.slice(0, 2)}</span>
           <span class="tp-sub">${proj.subBadge || proj.categoryLabel}</span>
         </div>`;

    card.innerHTML = `
      <div class="${thumbClass}">
        ${thumbContent}
        <span class="project-cat">${proj.categoryLabel}</span>
      </div>
      <div class="card-body">
        <div>
          <h3>${proj.title}</h3>
          <p>${proj.shortDesc}</p>
        </div>
        <div>
          <div class="chips" style="margin-bottom: 10px;">
            ${proj.tech.slice(0, 3).map((t) => `<span>${t}</span>`).join("")}
          </div>
          <span class="click-hint">Open App Dashboard →</span>
        </div>
      </div>
    `;

    card.addEventListener("click", () => {
      lastTriggerEl = card;
      openModal(idx);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        lastTriggerEl = card;
        openModal(idx);
      }
    });

    gridEl.appendChild(card);
  });
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

// Android-Style App Dashboard Modal Logic
const modal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");
const modalPrev = document.getElementById("modal-prev");
const modalNext = document.getElementById("modal-next");
const tabButtons = document.querySelectorAll(".bnav-btn");
const pages = document.querySelectorAll(".app-page");

function switchTab(tabName) {
  tabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  pages.forEach((page) => {
    page.classList.toggle("active", page.dataset.page === tabName);
  });
  document.querySelector(".app-viewport").scrollTop = 0;
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

function populateModal(proj) {
  const shell = document.querySelector(".app-shell");
  if (shell && proj.theme) {
    shell.style.setProperty("--p-color", proj.theme.color);
    shell.style.setProperty("--p-soft", proj.theme.soft);
    shell.style.setProperty("--p-border", proj.theme.border);
  }
  document.getElementById("modal-category").textContent = proj.categoryLabel;
  document.getElementById("modal-title").textContent = proj.title;
  document.getElementById("modal-tagline").textContent = proj.tagline;

  const banner = document.querySelector(".app-banner");
  const existingPlaceholder = banner.querySelector(".thumb-placeholder");
  if (existingPlaceholder) existingPlaceholder.remove();
  const modalImg = document.getElementById("modal-image");

  if (proj.image) {
    banner.classList.toggle("is-logo", proj.fit === "logo");
    banner.classList.remove("is-placeholder");
    modalImg.style.display = "block";
    modalImg.src = proj.image;
    modalImg.alt = `${proj.title} preview`;
  } else {
    banner.classList.remove("is-logo");
    banner.classList.add("is-placeholder");
    modalImg.style.display = "none";
    const ph = document.createElement("div");
    ph.className = "thumb-placeholder";
    ph.innerHTML = `<span class="tp-initials">${proj.initials || proj.title.slice(0, 2)}</span><span class="tp-sub">${proj.subBadge || proj.categoryLabel}</span>`;
    banner.insertBefore(ph, banner.firstChild);
  }
  document.getElementById("modal-overview").textContent = proj.overview;
  document.getElementById("modal-highlights").textContent = proj.highlights;

  document.getElementById("modal-kpis").innerHTML = proj.kpis
    .map(
      (k) => `
      <div class="kpi-tile">
        <span class="kpi-val">${k.val}</span>
        <span class="kpi-lbl">${k.lbl}</span>
      </div>`
    )
    .join("");

  document.getElementById("modal-screens").innerHTML = proj.screens
    .map(
      (s, i) => `
      <div class="screen-step" style="animation-delay: ${i * 0.06}s">
        <div class="step-num">${i + 1}</div>
        <div>
          <strong>${s.title}</strong>
          <span>${s.desc}</span>
        </div>
      </div>`
    )
    .join("");

  document.getElementById("modal-features").innerHTML = proj.features
    .map((f) => `<li>${f}</li>`)
    .join("");

  document.getElementById("modal-tech").innerHTML = proj.tech
    .map((t) => `<span>${t}</span>`)
    .join("");
}

function openModal(index) {
  currentModalIndex = index;
  populateModal(currentModalList[currentModalIndex]);
  switchTab("dashboard");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  if (document.activeElement && modal.contains(document.activeElement)) {
    document.activeElement.blur();
  }
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastTriggerEl) lastTriggerEl.focus();
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

modalPrev.addEventListener("click", () => {
  currentModalIndex =
    (currentModalIndex - 1 + currentModalList.length) % currentModalList.length;
  populateModal(currentModalList[currentModalIndex]);
  switchTab("dashboard");
});

modalNext.addEventListener("click", () => {
  currentModalIndex = (currentModalIndex + 1) % currentModalList.length;
  populateModal(currentModalList[currentModalIndex]);
  switchTab("dashboard");
});

document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("open")) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowLeft") modalPrev.click();
  if (e.key === "ArrowRight") modalNext.click();
});

// Initial render
renderProjects("all");

// Hero Android Launcher quick-open buttons
document.querySelectorAll("[data-open-id]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.openId;
    const allFilterBtn = document.querySelector('.filter-btn[data-filter="all"]');
    if (allFilterBtn && !allFilterBtn.classList.contains("active")) {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      allFilterBtn.classList.add("active");
      renderProjects("all");
    }
    const idx = currentModalList.findIndex((p) => p.id === id);
    if (idx !== -1) {
      lastTriggerEl = btn;
      openModal(idx);
    }
  });
});
