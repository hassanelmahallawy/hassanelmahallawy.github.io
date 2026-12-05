/* ---------------- window icons ---------------- */
const glyphs = {
  mycomputer:
    '<svg class="tico" viewBox="0 0 40 40"><rect x="4" y="6" width="32" height="22" rx="2" fill="#c9d6e8" stroke="#3c5e91"/><rect x="7" y="9" width="26" height="15" fill="#4f9be8"/></svg>',
  about:
    '<svg class="tico" viewBox="0 0 40 40"><path d="M7 4 H26 L32 10 V35 H7 Z" fill="#fffef2" stroke="#9ea6b8"/></svg>',
  experience:
    '<svg class="tico" viewBox="0 0 40 40"><rect x="7" y="5" width="26" height="30" rx="2" fill="#fff" stroke="#3b6cb7"/><rect x="7" y="5" width="26" height="7" fill="#2a63d1"/></svg>',
  projects:
    '<svg class="tico" viewBox="0 0 40 40"><path d="M4 12 L15 12 L18 8 L36 8 L36 32 L4 32 Z" fill="#ffd35c" stroke="#b98916"/></svg>',
  volunteering:
    '<svg class="tico" viewBox="0 0 40 40"><path d="M4 12 L15 12 L18 8 L36 8 L36 32 L4 32 Z" fill="#8fd3a8" stroke="#2d7a4d"/></svg>',
  skills:
    '<svg class="tico" viewBox="0 0 40 40"><rect x="6" y="6" width="28" height="28" rx="2" fill="#e8e4d8" stroke="#7a7665"/><rect x="10" y="10" width="20" height="5" fill="#2a63d1"/></svg>',
  contact:
    '<svg class="tico" viewBox="0 0 40 40"><rect x="5" y="9" width="30" height="22" rx="2" fill="#fff" stroke="#3c5e91"/><path d="M5 11 L20 22 L35 11" fill="none" stroke="#2a63d1" stroke-width="2"/></svg>',
  recyclebin:
    '<svg class="tico" viewBox="0 0 40 40"><rect x="11" y="12" width="18" height="20" rx="1" fill="#dfe6ee" stroke="#66778d"/></svg>'
};

/* ---------------- real project data ---------------- */
const projects = {
  p1: {
    title: "Real-Time Stock Market & News Streaming Analytics",
    shortTitle: "Stock Streaming",
    pipeline: "Finnhub WS/REST -> Kafka & Flume -> PySpark + TF-IDF RF -> Cassandra -> MongoDB",
    desc: "End-to-end streaming pipeline ingesting live WebSocket market trades (AAPL, AMZN, BTCUSDT, MSFT) and REST news into Apache Kafka, detecting 5% price-change alerts in PySpark Structured Streaming, scoring news sentiment with a trained TF-IDF + Random Forest UDF, and storing raw/aggregated metrics across Cassandra and MongoDB.",
    tags: ["Python", "Apache Kafka", "Apache Flume", "PySpark", "Cassandra", "MongoDB", "Scikit-learn"],
    url: "https://github.com/hassanelmahallawy/real-time-stock-market-streaming-analytics"
  },
  p2: {
    title: "SQL Server Medallion Data Warehouse",
    shortTitle: "SQL Data Warehouse",
    pipeline: "Bronze (Raw) -> Silver (Cleansed) -> Gold (Analytics Star Schema)",
    desc: "Modern relational data warehouse built in Microsoft SQL Server implementing Medallion Architecture (Bronze, Silver, Gold layers), T-SQL ETL pipelines, schema normalization, validation scripts, and dimensional modeling.",
    tags: ["SQL Server", "T-SQL", "ETL", "Medallion Architecture", "Star Schema"],
    url: "https://github.com/hassanelmahallawy/sql-data-warehouse-project"
  },
  p3: {
    title: "Itinerary Planner — ML Travel Recommender",
    shortTitle: "Itinerary Planner",
    pipeline: "JSON Plans + Places -> Feature Engineering -> XGBoost Multi-Label -> Gemini 2.0 Flash",
    desc: "Alexandria University graduation capstone covering 179 attractions across 5 Egyptian cities. Trained a MultiOutputClassifier(XGBClassifier) over MultiLabelBinarizer targets and paired candidate attractions with Gemini 2.0 Flash for day-by-day JSON itinerary sequencing.",
    tags: ["Python", "XGBoost", "Scikit-learn", "Pandas", "Gemini API"],
    url: "https://github.com/hassanelmahallawy/itinerary-planner"
  },
  p4: {
    title: "Smart Home & Fire Detection System (IoT)",
    shortTitle: "Smart Home IoT",
    pipeline: "ESP32 Sensors (Flame / LDR) -> Firebase Realtime DB -> Flutter Mobile App",
    desc: "Embedded-to-mobile IoT automation and fire safety system streaming real-time sensor telemetry from ESP32 C++ firmware to Firebase Realtime Database, actuating servo motors and syncing alerts with a Flutter app.",
    tags: ["C++ (ESP32)", "Firebase", "Dart", "Flutter", "IoT"],
    url: "https://github.com/hassanelmahallawy/Smart-Home-IoT"
  }
};

function projectListHtml() {
  return `<div class="explorer-grid" id="proj-grid">
    ${Object.entries(projects)
      .map(
        ([id, p]) => `
      <div class="exp-item" data-proj="${id}">
        <svg class="glyph" viewBox="0 0 40 40"><path d="M4 12 L15 12 L18 8 L36 8 L36 32 L4 32 Z" fill="#ffd35c" stroke="#b98916"/></svg>
        <div class="lbl">${p.shortTitle}</div>
      </div>`
      )
      .join("")}
  </div>`;
}

function projectDetailHtml(id) {
  const p = projects[id];
  return `<div class="proj-detail">
    <button type="button" class="back-link" onclick="showProjectList()">&larr; Back to Projects</button>
    <h3>${p.title}</h3>
    <div class="proj-pipeline">${p.pipeline}</div>
    <p>${p.desc}</p>
    <div class="proj-tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
    <a class="link-choice" href="${p.url}" target="_blank" rel="noopener noreferrer" style="max-width:210px;">
      <span>Open Repository on GitHub &rarr;</span>
    </a>
  </div>`;
}

function showProjectList() {
  const body = document.getElementById("projects-body");
  if (body) {
    body.innerHTML = projectListHtml();
    attachProjectClicks();
    const st = document.getElementById("projects-status");
    if (st) st.textContent = "4 objects";
  }
}

function attachProjectClicks() {
  document.querySelectorAll("#proj-grid .exp-item").forEach((el) => {
    el.addEventListener("click", () => {
      const id = el.getAttribute("data-proj");
      const body = document.getElementById("projects-body");
      body.innerHTML = projectDetailHtml(id);
      const st = document.getElementById("projects-status");
      if (st) st.textContent = projects[id].shortTitle;
    });
  });
}

/* ---------------- window definitions ---------------- */
const winDefs = {
  mycomputer: {
    title: "My Computer",
    icon: glyphs.mycomputer,
    width: 500,
    height: 320,
    content: `
      <div class="menubar"><span>File</span><span>Edit</span><span>View</span><span>Help</span></div>
      <div class="win-body">
        <div class="explorer-grid">
          <div class="exp-item" data-open="about">${glyphs.about.replace('class="tico"', 'class="glyph"')}<div class="lbl">AboutMe.txt</div></div>
          <div class="exp-item" data-open="experience">${glyphs.experience.replace('class="tico"', 'class="glyph"')}<div class="lbl">Experience.doc</div></div>
          <div class="exp-item" data-open="projects">${glyphs.projects.replace('class="tico"', 'class="glyph"')}<div class="lbl">Projects</div></div>
          <div class="exp-item" data-open="volunteering">${glyphs.volunteering.replace('class="tico"', 'class="glyph"')}<div class="lbl">Volunteering</div></div>
          <div class="exp-item" data-open="skills">${glyphs.skills.replace('class="tico"', 'class="glyph"')}<div class="lbl">Skills.sys</div></div>
          <div class="exp-item" data-open="contact">${glyphs.contact.replace('class="tico"', 'class="glyph"')}<div class="lbl">Contact.exe</div></div>
        </div>
      </div>
      <div class="win-statusbar"><span>6 objects</span><span>Hassan Elmahallawy · elmahallawy.me</span></div>
    `
  },
  about: {
    title: "AboutMe.txt - Notepad",
    icon: glyphs.about,
    width: 450,
    height: 320,
    content: `
      <div class="menubar"><span>File</span><span>Edit</span><span>Format</span><span>View</span></div>
      <div class="win-body">
        <div class="notepad-text">Hassan Mohamed Elmahallawy
Software, Data & GTM Engineer

Current Role : GTM Engineer @ iSkala
Education    : B.Sc. Computer & Data Science
               Alexandria University (Sep 2021 - Jul 2025)
Location     : Alexandria, Egypt (willing to relocate)
SQL Practice : 50+ LeetCode SQL problems

What I build:
- End-to-end data pipelines (Kafka, PySpark, ETL/ELT)
- Relational databases & warehouses (SQL Server, PostgreSQL)
- Backend systems & Python workflow automation
- GTM data enrichment & commercial operations tooling

Tip: Open Experience.doc for my full timeline (including
EVA pharma, Military Service, and iSkala), or Projects for
live source code on GitHub.</div>
      </div>
      <div class="win-statusbar"><span>Ln 1, Col 1</span><span>UTF-8</span></div>
    `
  },
  experience: {
    title: "Experience.doc - WordPad",
    icon: glyphs.experience,
    width: 600,
    height: 440,
    content: `
      <div class="menubar"><span>File</span><span>Edit</span><span>View</span><span>Insert</span><span>Format</span></div>
      <div class="doc-toolbar">
        <span><b>Document:</b> Career &amp; Engineering Timeline</span>
        <span>Chronological (Newest First)</span>
      </div>
      <div class="win-body">
        <div class="doc-page">
          <div class="doc-header">
            <h2>Experience &amp; Service Timeline</h2>
            <p>Software Engineering, Data Engineering, Backend Development, and GTM Systems</p>
          </div>

          <div class="exp-entry current">
            <div class="exp-head">
              <div>
                <span class="exp-role">GTM Engineer</span> · <span class="exp-org">iSkala</span>
                <span class="exp-pill live">CURRENT</span>
              </div>
              <span class="exp-date">Present</span>
            </div>
            <div class="exp-sub">Egypt · Commercial &amp; Data Automation</div>
            <ul>
              <li>Building data-driven go-to-market workflows, structured dataset enrichment pipelines, and Python automation supporting B2B commercial operations.</li>
            </ul>
          </div>

          <div class="exp-entry">
            <div class="exp-head">
              <div><span class="exp-role">Backend Developer Intern</span> · <span class="exp-org">EVA pharma</span></div>
              <span class="exp-date">Jul 2026 – Aug 2026 · 2 mos</span>
            </div>
            <div class="exp-sub">Cairo, Egypt · Hybrid · Internship</div>
            <ul>
              <li>Contributed to backend software engineering and server-side service workflows inside an enterprise pharmaceutical tech environment.</li>
            </ul>
          </div>

          <div class="exp-entry break">
            <div class="exp-head">
              <div>
                <span class="exp-role">Mandatory Military Service</span>
                <span class="exp-pill duty">CAREER BREAK</span>
              </div>
              <span class="exp-date">Oct 2025 – Dec 2026 · 1 yr 3 mos</span>
            </div>
            <div class="exp-sub">Egypt · National Service</div>
            <ul>
              <li>Fulfilled mandatory national military service following university graduation while continuing technical upskilling and transitioning back into engineering.</li>
            </ul>
          </div>

          <div class="exp-entry">
            <div class="exp-head">
              <div><span class="exp-role">Data Specialist (Intern)</span> · <span class="exp-org">iSkala</span></div>
              <span class="exp-date">Jul 2025 – Sep 2025 · 3 mos</span>
            </div>
            <div class="exp-sub">Alexandria, Egypt · On-site · Internship</div>
            <ul>
              <li>Cleaned, transformed, and managed structured CSV datasets to improve data quality and consistency across business workflows.</li>
              <li>Developed a Python automation script that significantly reduced manual processing time across repeated formatting tasks.</li>
              <li>Gained practical exposure to B2B data operations inside a commercial startup.</li>
            </ul>
          </div>

          <div class="exp-entry">
            <div class="exp-head">
              <div><span class="exp-role">Software Developer Intern</span> · <span class="exp-org">HNDL Fleet Management</span></div>
              <span class="exp-date">Jun 2024 – Jul 2024 · 2 mos</span>
            </div>
            <div class="exp-sub">Alexandria, Egypt · On-site · Internship</div>
            <ul>
              <li>Designed and managed relational database structures supporting core fleet operations platform features.</li>
              <li>Collaborated in Agile sprints, contributing to sprint planning, daily stand-ups, and code reviews.</li>
            </ul>
          </div>

          <div class="doc-footer-link">
            <span>Looking for community leadership &amp; STEM work?</span>
            <button type="button" class="xp-btn" data-open="volunteering">Open Volunteering &rarr;</button>
          </div>
        </div>
      </div>
      <div class="win-statusbar"><span>5 timeline entries</span><span>Ready</span></div>
    `
  },
  projects: {
    title: "Projects",
    icon: glyphs.projects,
    width: 540,
    height: 360,
    content: `
      <div class="menubar"><span>File</span><span>Edit</span><span>View</span><span>Favorites</span></div>
      <div class="win-body" id="projects-body">${projectListHtml()}</div>
      <div class="win-statusbar"><span id="projects-status">4 objects</span><span>Click any folder to inspect architecture</span></div>
    `,
    afterOpen: attachProjectClicks
  },
  volunteering: {
    title: "Volunteering",
    icon: glyphs.volunteering,
    width: 540,
    height: 360,
    content: `
      <div class="menubar"><span>File</span><span>Edit</span><span>View</span><span>Help</span></div>
      <div class="win-body">
        <div class="vol-grid">
          <div class="vol-card">
            <div class="vol-top">
              <h3>Event Coordinator · Jesuit Cultural Center</h3>
              <span class="exp-date">Sep 2023 – Aug 2024 · 1 yr</span>
            </div>
            <span class="vol-cat">Arts and Culture</span>
            <ul>
              <li>Led teams and coordinated tasks to ensure smooth execution of cultural events.</li>
              <li>Assisted attendees and resolved on-site challenges, gaining hands-on problem-solving experience.</li>
            </ul>
          </div>

          <div class="vol-card">
            <div class="vol-top">
              <h3>Program Coordinator · Bibliotheca Alexandrina</h3>
              <span class="exp-date">Jun 2023 – Feb 2024 · 9 mos</span>
            </div>
            <span class="vol-cat">Education &amp; STEM</span>
            <ul>
              <li>Organized robotics workshops for children at the Planetarium Science Center, supporting STEM education initiatives.</li>
              <li>Contributed to the 18th edition of the Bibliotheca Alexandrina Book Fair, assisting with event coordination and logistics.</li>
            </ul>
          </div>
        </div>
      </div>
      <div class="win-statusbar"><span>2 volunteering roles</span><span>Alexandria, Egypt</span></div>
    `
  },
  skills: {
    title: "Skills.sys Properties",
    icon: glyphs.skills,
    width: 500,
    height: 390,
    content: `
      <div class="win-body gray" style="padding:12px 12px 0;">
        <div class="tabs" role="tablist">
          <div class="tab active" data-tab="stack" role="tab">Core Stack</div>
          <div class="tab" data-tab="data" role="tab">Data &amp; Tools</div>
          <div class="tab" data-tab="certs" role="tab">Education &amp; Certs</div>
        </div>
        <div class="tab-panel">
          <div class="tab-pane active" data-pane="stack">
            <fieldset class="prop-group">
              <legend>Databases &amp; Query Optimization</legend>
              <div class="chip-row">
                <span class="chip">Microsoft SQL Server</span>
                <span class="chip">PostgreSQL</span>
                <span class="chip">MySQL</span>
                <span class="chip">Apache Cassandra</span>
                <span class="chip">MongoDB</span>
                <span class="chip">Window Functions</span>
                <span class="chip">Indexing &amp; Execution Plans</span>
                <span class="chip">Star / Snowflake Schema</span>
              </div>
            </fieldset>
            <fieldset class="prop-group">
              <legend>Languages &amp; Backend</legend>
              <div class="chip-row">
                <span class="chip">Python</span>
                <span class="chip">SQL (T-SQL)</span>
                <span class="chip">C++</span>
                <span class="chip">Bash</span>
                <span class="chip">Dart / Flutter</span>
              </div>
            </fieldset>
            <fieldset class="prop-group">
              <legend>Problem Solving</legend>
              <p>Completed <b>50+ SQL problems</b> on LeetCode covering query optimization, joins, and aggregations.</p>
            </fieldset>
          </div>

          <div class="tab-pane" data-pane="data">
            <fieldset class="prop-group">
              <legend>Big Data &amp; Streaming</legend>
              <div class="chip-row">
                <span class="chip">Apache Kafka</span>
                <span class="chip">Apache Spark (PySpark)</span>
                <span class="chip">Apache Flume</span>
                <span class="chip">Apache NiFi</span>
                <span class="chip">Hadoop</span>
                <span class="chip">ETL / ELT Pipelines</span>
                <span class="chip">SSIS</span>
                <span class="chip">Data Warehousing</span>
              </div>
            </fieldset>
            <fieldset class="prop-group">
              <legend>Analytics, ML &amp; Environments</legend>
              <div class="chip-row">
                <span class="chip">Pandas</span>
                <span class="chip">NumPy</span>
                <span class="chip">Scikit-learn</span>
                <span class="chip">XGBoost</span>
                <span class="chip">Matplotlib</span>
                <span class="chip">Power BI</span>
                <span class="chip">Docker</span>
                <span class="chip">Git</span>
                <span class="chip">Linux (Ubuntu)</span>
              </div>
            </fieldset>
          </div>

          <div class="tab-pane" data-pane="certs">
            <fieldset class="prop-group">
              <legend>Education</legend>
              <p><b>B.Sc. in Computer and Data Science</b> — Alexandria University (Sep 2021 – Jul 2025)</p>
              <p>Graduation Project: <i>Itinerary Planner</i> — ML travel recommendation on real-world tourism datasets.</p>
            </fieldset>
            <fieldset class="prop-group">
              <legend>Certifications &amp; Programs</legend>
              <ul>
                <li>Big Data Engineering — <b>Samsung Innovation Campus</b></li>
                <li>Data Engineering Program — <b>Digital Egypt Pioneers Initiative (DEPI)</b></li>
                <li>Data Analysis Professional Nanodegree — <b>Udacity</b></li>
                <li>Database Fundamentals — <b>MaharaTech</b></li>
              </ul>
            </fieldset>
          </div>
        </div>
      </div>
      <div class="win-statusbar"><span>System: Hassan Elmahallawy (2025 B.Sc. Edition)</span><span>Active</span></div>
    `,
    afterOpen: (winEl) => {
      const tabs = winEl.querySelectorAll(".tab");
      const panes = winEl.querySelectorAll(".tab-pane");
      tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          const target = tab.getAttribute("data-tab");
          tabs.forEach((t) => t.classList.remove("active"));
          panes.forEach((p) => p.classList.remove("active"));
          tab.classList.add("active");
          const pane = winEl.querySelector(`.tab-pane[data-pane="${target}"]`);
          if (pane) pane.classList.add("active");
        });
      });
    }
  },
  contact: {
    title: "Contact Setup Wizard",
    icon: glyphs.contact,
    width: 450,
    height: 360,
    content: `
      <div class="wizard">
        <div class="wizard-header">
          <div>
            <h2>Get In Touch</h2>
            <p>Connect with Hassan Elmahallawy · Alexandria, Egypt</p>
          </div>
          <div style="font-size:24px;">✉️</div>
        </div>
        <div class="wizard-body">
          <a class="link-choice" href="mailto:hassan.elmahallawy@gmail.com">
            <span>📧 &nbsp; Email: hassan.elmahallawy@gmail.com</span>
            <small>Mailto &rarr;</small>
          </a>
          <a class="link-choice" href="https://github.com/hassanelmahallawy" target="_blank" rel="noopener noreferrer">
            <span>🐙 &nbsp; GitHub: github.com/hassanelmahallawy</span>
            <small>Open &rarr;</small>
          </a>
          <a class="link-choice" href="https://www.linkedin.com/in/hassan-elmahallawy" target="_blank" rel="noopener noreferrer">
            <span>💼 &nbsp; LinkedIn: in/hassan-elmahallawy</span>
            <small>Open &rarr;</small>
          </a>
          <a class="link-choice" href="https://www.kaggle.com/hassanmo1" target="_blank" rel="noopener noreferrer">
            <span>📊 &nbsp; Kaggle: kaggle.com/hassanmo1</span>
            <small>Open &rarr;</small>
          </a>
        </div>
        <div class="wizard-footer">
          <button type="button" class="xp-btn" id="copy-email-btn">Copy Email</button>
          <div>
            <button type="button" class="xp-btn" onclick="closeTopWindow()">Close</button>
          </div>
        </div>
      </div>
    `,
    afterOpen: (winEl) => {
      const btn = winEl.querySelector("#copy-email-btn");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const email = "hassan.elmahallawy@gmail.com";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(email)
            .then(() => {
              btn.textContent = "Copied!";
              setTimeout(() => {
                btn.textContent = "Copy Email";
              }, 1800);
            })
            .catch(() => {
              btn.textContent = email;
            });
        } else {
          btn.textContent = email;
        }
      });
    }
  },
  recyclebin: {
    title: "Recycle Bin",
    icon: glyphs.recyclebin,
    width: 380,
    height: 200,
    content: `
      <div class="win-body" style="display:flex;align-items:center;justify-content:center;text-align:center;color:#666;font-size:12px;">
        <div>
          This folder is empty.<br/>
          <span style="font-size:10.5px;color:#888;">(No rejected career paths or bloated AI slop found.)</span>
        </div>
      </div>
      <div class="win-statusbar"><span>0 objects</span><span>Clean</span></div>
    `
  }
};

/* ---------------- window manager ---------------- */
let zTop = 10;
const openWins = {};
let winOffset = 0;

function openWindow(id) {
  if (openWins[id]) {
    focusWindow(id);
    return;
  }
  const def = winDefs[id];
  if (!def) return;

  const el = document.createElement("div");
  el.className = "win";
  el.style.width = def.width + "px";
  el.style.height = def.height + "px";

  const maxLeft = Math.max(8, window.innerWidth - def.width - 16);
  const maxTop = Math.max(8, window.innerHeight - def.height - 48);
  const left = Math.min(maxLeft, 110 + (winOffset % 5) * 28);
  const top = Math.min(maxTop, 28 + (winOffset % 5) * 26);
  el.style.left = left + "px";
  el.style.top = top + "px";
  winOffset++;
  el.style.zIndex = ++zTop;

  el.innerHTML = `
    <div class="titlebar" data-drag>
      <div class="titlebar-title">${def.icon}<span>${def.title}</span></div>
      <div class="win-btns">
        <button type="button" class="win-btn" data-min aria-label="Minimize">_</button>
        <button type="button" class="win-btn" data-max aria-label="Maximize">&#9633;</button>
        <button type="button" class="win-btn close" data-close aria-label="Close">&#10005;</button>
      </div>
    </div>
    ${def.content}
  `;

  document.getElementById("windows-root").appendChild(el);
  makeDraggable(el);
  el.addEventListener("mousedown", () => focusWindow(id));

  el.querySelector("[data-close]").addEventListener("click", (e) => {
    e.stopPropagation();
    closeWindow(id);
  });
  el.querySelector("[data-min]").addEventListener("click", (e) => {
    e.stopPropagation();
    minimizeWindow(id);
  });
  el.querySelector("[data-max]").addEventListener("click", (e) => {
    e.stopPropagation();
    el.classList.toggle("maximized");
    focusWindow(id);
  });

  el.querySelectorAll("[data-open]").forEach((item) => {
    item.addEventListener("click", () => openWindow(item.getAttribute("data-open")));
  });

  const taskBtn = document.createElement("div");
  taskBtn.className = "task-win-btn active";
  taskBtn.innerHTML = `${def.icon}<span>${def.title}</span>`;
  taskBtn.addEventListener("click", () => toggleMinimize(id));
  document.getElementById("open-windows").appendChild(taskBtn);

  openWins[id] = { el, taskBtn, minimized: false };
  focusWindow(id);

  if (def.afterOpen) def.afterOpen(el);
}

function focusWindow(id) {
  Object.entries(openWins).forEach(([wid, w]) => {
    if (wid === id) {
      w.el.style.zIndex = ++zTop;
      w.el.classList.remove("blurred");
      w.el.style.display = "flex";
      w.el.style.flexDirection = "column";
      w.minimized = false;
      w.taskBtn.classList.add("active");
    } else {
      w.el.classList.add("blurred");
      w.taskBtn.classList.remove("active");
    }
  });
}

function toggleMinimize(id) {
  const w = openWins[id];
  if (!w) return;
  if (w.minimized) {
    focusWindow(id);
  } else {
    minimizeWindow(id);
  }
}

function minimizeWindow(id) {
  const w = openWins[id];
  if (!w) return;
  w.el.style.display = "none";
  w.minimized = true;
  w.taskBtn.classList.remove("active");
}

function closeWindow(id) {
  const w = openWins[id];
  if (!w) return;
  w.el.remove();
  w.taskBtn.remove();
  delete openWins[id];
}

function closeTopWindow() {
  let topId = null;
  let topZ = -1;
  Object.entries(openWins).forEach(([id, w]) => {
    const z = parseInt(w.el.style.zIndex || 0, 10);
    if (z > topZ && !w.minimized) {
      topZ = z;
      topId = id;
    }
  });
  if (topId) closeWindow(topId);
}

function makeDraggable(el) {
  const handle = el.querySelector("[data-drag]");
  let dragging = false;
  let offX = 0;
  let offY = 0;

  const clampPos = (x, y) => {
    const maxX = Math.max(0, window.innerWidth - 120);
    const maxY = Math.max(0, window.innerHeight - 68);
    return {
      left: Math.min(maxX, Math.max(0, x)),
      top: Math.min(maxY, Math.max(0, y))
    };
  };

  handle.addEventListener("mousedown", (e) => {
    if (e.target.closest(".win-btns") || el.classList.contains("maximized")) return;
    dragging = true;
    offX = e.clientX - el.offsetLeft;
    offY = e.clientY - el.offsetTop;
    e.preventDefault();
  });

  window.addEventListener("mousemove", (e) => {
    if (!dragging) return;
    const pos = clampPos(e.clientX - offX, e.clientY - offY);
    el.style.left = pos.left + "px";
    el.style.top = pos.top + "px";
  });

  window.addEventListener("mouseup", () => {
    dragging = false;
  });

  handle.addEventListener("touchstart", (e) => {
    if (e.target.closest(".win-btns") || el.classList.contains("maximized")) return;
    const t = e.touches[0];
    dragging = true;
    offX = t.clientX - el.offsetLeft;
    offY = t.clientY - el.offsetTop;
  });

  window.addEventListener("touchmove", (e) => {
    if (!dragging) return;
    const t = e.touches[0];
    const pos = clampPos(t.clientX - offX, t.clientY - offY);
    el.style.left = pos.left + "px";
    el.style.top = pos.top + "px";
  });

  window.addEventListener("touchend", () => {
    dragging = false;
  });
}

/* ---------------- desktop icon clicks ---------------- */
document.querySelectorAll(".desktop-icon").forEach((icon) => {
  const activate = () => {
    document.querySelectorAll(".desktop-icon").forEach((i) => i.classList.remove("selected"));
    icon.classList.add("selected");
    openWindow(icon.getAttribute("data-open"));
    document.getElementById("helper").classList.remove("show");
  };
  icon.addEventListener("click", activate);
  icon.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      activate();
    }
  });
});

/* ---------------- start menu & helper ---------------- */
const startBtn = document.getElementById("start-btn");
const startMenu = document.getElementById("start-menu");

startBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const open = startMenu.classList.toggle("open");
  startBtn.setAttribute("aria-expanded", open ? "true" : "false");
});

document.addEventListener("click", (e) => {
  if (!startMenu.contains(e.target) && e.target !== startBtn && !startBtn.contains(e.target)) {
    startMenu.classList.remove("open");
    startBtn.setAttribute("aria-expanded", "false");
  }
});

startMenu.querySelectorAll(".sm-item[data-open]").forEach((item) => {
  item.addEventListener("click", () => {
    openWindow(item.getAttribute("data-open"));
    startMenu.classList.remove("open");
    startBtn.setAttribute("aria-expanded", "false");
    document.getElementById("helper").classList.remove("show");
  });
});

document.getElementById("logoff-btn").addEventListener("click", () => {
  startMenu.classList.remove("open");
  startBtn.setAttribute("aria-expanded", "false");
  openWindow("contact");
});

document.getElementById("helper-close").addEventListener("click", () => {
  document.getElementById("helper").classList.remove("show");
});

document.getElementById("desktop").addEventListener("click", (e) => {
  if (e.target.id === "desktop") {
    document.querySelectorAll(".desktop-icon").forEach((i) => i.classList.remove("selected"));
  }
});

/* ---------------- clock ---------------- */
function tick() {
  const d = new Date();
  let h = d.getHours();
  const m = d.getMinutes();
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12;
  if (h === 0) h = 12;
  document.getElementById("clock").textContent = `${h}:${String(m).padStart(2, "0")} ${ampm}`;
}
tick();
setInterval(tick, 10000);

/* open AboutMe + Experience on desktop so the portfolio opens with immediate context */
setTimeout(() => {
  if (window.innerWidth > 720) {
    openWindow("about");
    openWindow("experience");
  } else {
    openWindow("experience");
  }
}, 250);
