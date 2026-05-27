const metrics = {
  dashboard: [
    ["AI-led completions", "92%", "+4.2% vs last month", "AI"],
    ["Active workflows", "128", "+12 deployed this week", "WF"],
    ["Revenue pipeline", "$2.46M", "+18.6% this quarter", "$"],
    ["Open approvals", "23", "5 need attention", "OK", "warning"]
  ],
  automation: [
    ["Runs today", "48,302", "+9.8% from yesterday", "WF"],
    ["Success rate", "98.7%", "+0.4% this week", "OK"],
    ["Time reclaimed", "1,840 h", "+316 hours this month", "HR"],
    ["Exceptions", "34", "11 need review", "!", "warning"]
  ],
  crm: [
    ["Qualified leads", "146", "+21 this week", "CR"],
    ["Pipeline value", "$2.46M", "+18.6% QoQ", "$"],
    ["Close rate", "34.2%", "+3.1 points", "OK"],
    ["At risk", "7", "Review today", "!", "warning"]
  ],
  people: [
    ["Active employees", "284", "+14 this quarter", "HR"],
    ["Open roles", "18", "6 priority hires", "+"],
    ["AI-screened", "1,248", "+32% this month", "AI"],
    ["Onboarding", "12", "3 actions due", "OK", "warning"]
  ],
  finance: [
    ["Monthly revenue", "$684k", "+13.4% MoM", "$"],
    ["Operating margin", "31.8%", "+2.4 points", "UP"],
    ["Invoices automated", "94%", "+6.2 points", "AI"],
    ["Pending spend", "$48.2k", "5 approvals due", "OK", "warning"]
  ],
  analytics: [
    ["Data sources", "34", "All syncing live", "DB"],
    ["Model accuracy", "96.4%", "+1.1 points", "AI"],
    ["Decisions aided", "12.6k", "+28% this month", "UP"],
    ["Alerts", "6", "2 high priority", "!", "warning"]
  ]
};

const pageMeta = {
  dashboard: ["Command Center", "Good afternoon. Here is what intelligent operations are handling today."],
  automation: ["Automation Hub", "Monitor AI workflows that run the repetitive and power the critical."],
  crm: ["CRM & Sales", "Personalized journeys and opportunity intelligence in one pipeline."],
  people: ["Talent & HR", "Automated hiring and workforce actions built for growing teams."],
  finance: ["Finance", "Live financial operations with approvals and automated reconciliation."],
  analytics: ["Decision Analytics", "Real-time insight across connected business systems."],
  chat: ["Org Chat", "Talk securely with everyone across BioQubiit Autozen."],
  access: ["Access Control", "Assign teams and roles for every member in the organization."]
};

const roles = {
  admin: {
    label: "Administrator",
    allowed: ["dashboard", "automation", "crm", "people", "finance", "analytics", "chat", "access"],
    canDeploy: true
  },
  operations: {
    label: "Operations Manager",
    allowed: ["dashboard", "automation", "people", "finance", "analytics", "chat"],
    canDeploy: true
  },
  sales: {
    label: "Sales Manager",
    allowed: ["dashboard", "crm", "analytics", "chat"],
    canDeploy: false
  },
  employee: {
    label: "Employee",
    allowed: ["dashboard", "chat"],
    canDeploy: false
  }
};

const workflows = [
  ["Invoice Matching", "Finance | Every 15 minutes", "99.1%", true],
  ["Lead Qualification", "CRM | Event triggered", "96.8%", true],
  ["Resume Screening", "Talent | Daily intake", "94.2%", true],
  ["Support Escalation", "Service Ops | Real time", "91.5%", false]
];

const moduleRecords = {
  crm: [
    ["Asteria Health", "AI Process Suite", "$420,000", "Negotiation", "review"],
    ["Nexora Logistics", "Decision Automation", "$315,000", "Qualified", "active"],
    ["Orion Retail", "Personalisation Engine", "$185,500", "Proposal", "pending"],
    ["Vertex Labs", "Analytics Platform", "$96,000", "Discovery", "active"]
  ],
  people: [
    ["AI Solutions Architect", "Engineering", "34 applicants", "Screening", "review"],
    ["Enterprise Account Lead", "Sales", "18 applicants", "Interviews", "active"],
    ["Automation Analyst", "Delivery", "42 applicants", "Shortlist", "pending"],
    ["People Operations Partner", "HR", "12 applicants", "Offer", "active"]
  ],
  finance: [
    ["INV-2048 | Cloud infrastructure", "Platform", "$21,450", "Approval", "review"],
    ["INV-2047 | AI inference usage", "Product", "$12,180", "Matched", "active"],
    ["INV-2043 | Hiring partners", "Talent", "$8,700", "Pending", "pending"],
    ["INV-2039 | CRM integration", "Sales", "$5,900", "Paid", "active"]
  ],
  analytics: [
    ["Revenue forecasting", "Finance + CRM", "96.4%", "Healthy", "active"],
    ["Attrition signals", "Talent", "91.2%", "Review", "review"],
    ["Service demand", "Operations", "94.8%", "Healthy", "active"],
    ["Lead scoring", "CRM", "89.6%", "Tuning", "pending"]
  ]
};

const crmDrilldowns = {
  qualified: {
    title: "Qualified leads",
    note: "High-intent accounts ready for personalized outreach",
    records: [
      ["Nexora Logistics", "Decision Automation", "$315,000", "Qualified", "active"],
      ["Kinetix Mobility", "Computer Vision", "$272,000", "Qualified", "active"],
      ["Brightpath Education", "AI Personalisation", "$168,000", "Qualified", "active"],
      ["Cloudspan Energy", "Process Automation", "$126,500", "Qualified", "review"]
    ]
  },
  pipeline: {
    title: "Pipeline value",
    note: "Highest-value opportunities contributing to the $2.46M forecast",
    records: [
      ["Asteria Health", "AI Process Suite", "$420,000", "Negotiation", "review"],
      ["Nexora Logistics", "Decision Automation", "$315,000", "Qualified", "active"],
      ["Kinetix Mobility", "Computer Vision", "$272,000", "Proposal", "active"],
      ["Orion Retail", "Personalisation Engine", "$185,500", "Proposal", "pending"]
    ]
  },
  close: {
    title: "Close rate",
    note: "Recently converted opportunities informing the 34.2% close rate",
    records: [
      ["Zenith Foods", "Supply Forecasting", "$238,000", "Won", "active"],
      ["Lumen Bank", "Decision Automation", "$204,500", "Won", "active"],
      ["NovaServe", "Service Operations", "$148,000", "Won", "active"],
      ["Helio Manufacturing", "Vision Quality Check", "$117,000", "Won", "active"]
    ]
  },
  risk: {
    title: "At-risk opportunities",
    note: "Accounts requiring attention today to protect forecast revenue",
    records: [
      ["Asteria Health", "AI Process Suite", "$420,000", "Legal delay", "review"],
      ["Orion Retail", "Personalisation Engine", "$185,500", "No response", "pending"],
      ["Monarch Telecom", "CRM Automation", "$164,000", "Budget review", "review"],
      ["Cobalt Pharma", "Data Analytics", "$142,500", "Security review", "pending"]
    ]
  }
};

const chatDirectory = [
  { id: "all-org", name: "All Organization", type: "channel", meta: "284 members", unread: 2 },
  { id: "delivery", name: "Delivery & Automation", type: "channel", meta: "42 members", unread: 1 },
  { id: "sales", name: "Sales Pipeline", type: "channel", meta: "28 members", unread: 0 },
  { id: "leadership", name: "Leadership Updates", type: "channel", meta: "12 members", unread: 1 },
  { id: "priya", name: "Priya Sharma", role: "Head of Delivery", type: "person", status: "online" },
  { id: "aarav", name: "Aarav Mehta", role: "Sales Director", type: "person", status: "online" },
  { id: "ishita", name: "Ishita Rao", role: "People Operations", type: "person", status: "away" },
  { id: "vivek", name: "Vivek Nair", role: "Finance Lead", type: "person", status: "online" }
];

const chatThreads = {
  "all-org": [
    { author: "Priya Sharma", initials: "PS", time: "09:18", body: "Good morning team. The service automation release is now live in all regions." },
    { author: "Aarav Mehta", initials: "AM", time: "09:31", body: "Excellent. Sales will share the updated customer rollout brief this afternoon." },
    { author: "Nikhil", initials: "NK", time: "09:42", body: "I will monitor the initial workflow metrics and post a summary here." }
  ],
  delivery: [
    { author: "Priya Sharma", initials: "PS", time: "10:08", body: "Invoice matching accuracy crossed 99%. Please review the exception queue before deployment." },
    { author: "Nikhil", initials: "NK", time: "10:16", body: "Reviewing the flagged cases now. The new workflow looks ready." }
  ],
  sales: [
    { author: "Aarav Mehta", initials: "AM", time: "11:04", body: "Seven expansion accounts were surfaced by the CRM model. Let us coordinate outreach ownership." }
  ],
  leadership: [
    { author: "Ananya Bose", initials: "AB", time: "Yesterday", body: "Monthly operating review is available. Please share department notes before Friday." }
  ],
  priya: [
    { author: "Priya Sharma", initials: "PS", time: "09:52", body: "Can you check the latest automation exception count before our stand-up?" }
  ],
  aarav: [
    { author: "Aarav Mehta", initials: "AM", time: "Yesterday", body: "The pipeline drill-down is helpful. We should use it in tomorrow's forecast call." }
  ],
  ishita: [],
  vivek: [
    { author: "Vivek Nair", initials: "VN", time: "10:25", body: "Finance approvals are updated. Two vendor invoices still need sign-off." }
  ]
};

const teams = ["Executive", "Delivery & Automation", "Sales", "People Operations", "Finance", "Engineering"];

const teamMembers = [
  { id: "priya", name: "Priya Sharma", email: "priya@bioqubiitautozen.io", team: "Delivery & Automation", role: "operations", status: "Active" },
  { id: "aarav", name: "Aarav Mehta", email: "aarav@bioqubiitautozen.io", team: "Sales", role: "sales", status: "Active" },
  { id: "ishita", name: "Ishita Rao", email: "ishita@bioqubiitautozen.io", team: "People Operations", role: "employee", status: "Active" },
  { id: "vivek", name: "Vivek Nair", email: "vivek@bioqubiitautozen.io", team: "Finance", role: "operations", status: "Active" },
  { id: "diya", name: "Diya Menon", email: "diya@bioqubiitautozen.io", team: "Engineering", role: "employee", status: "Invited" },
  { id: "rishi", name: "Rishi Kapoor", email: "rishi@bioqubiitautozen.io", team: "Sales", role: "employee", status: "Active" }
];

const content = document.querySelector("#content");
const search = document.querySelector("#search");
const accountPanel = document.querySelector("#account-panel");
const accountTrigger = document.querySelector("#account-menu-trigger");
const roleSelect = document.querySelector("#role-select");
const deployButton = document.querySelector("#open-deploy");
const authScreen = document.querySelector("#auth-screen");
let currentView = "dashboard";
let activeCrmMetric = "";
let activeChatId = "all-org";
let currentUser = {
  name: "Nikhil",
  email: "nikhil@bioqubiitautozen.io",
  role: "admin"
};

function metricCards(view) {
  const crmKeys = ["qualified", "pipeline", "close", "risk"];
  return `<section class="metrics" aria-label="Performance indicators">${metrics[view].map(([label, value, trend, icon, style], index) => {
    const clickable = view === "crm";
    const tag = clickable ? "button" : "article";
    const key = crmKeys[index];
    const selected = clickable && activeCrmMetric === key;
    return `
    <${tag} class="metric ${clickable ? "metric-clickable" : ""} ${selected ? "selected" : ""}" ${clickable ? `data-crm-metric="${key}" aria-pressed="${selected}"` : ""}>
      <div class="metric-head"><span>${label}</span><span class="metric-icon">${icon}</span></div>
      <strong>${value}</strong>
      <span class="trend ${style || ""}">${trend}</span>
    </${tag}>`;
  }).join("")}</section>`;
}

function heading(view) {
  const [title, subtitle] = pageMeta[view];
  return `<section class="page-title">
    <div><p class="eyebrow">BIOQUBIIT AUTOZEN ERP</p><h1>${title}</h1><p>${subtitle}</p></div>
    <button class="date-control">Today, 27 May 2026 v</button>
  </section>`;
}

function dashboard() {
  return `${heading("dashboard")}${metricCards("dashboard")}
    <section class="dashboard-grid">
      <article class="panel">
        <div class="panel-heading"><h2>Automation impact</h2><button class="ghost-btn">This week v</button></div>
        <div class="chart" aria-label="Automation impact chart">
          <div class="chart-lines">
            <span class="chart-bar" style="--value:40%"></span>
            <span class="chart-bar" style="--value:57%"></span>
            <span class="chart-bar" style="--value:51%"></span>
            <span class="chart-bar" style="--value:74%"></span>
            <span class="chart-bar active" style="--value:88%"><em>1,840 hours</em></span>
            <span class="chart-bar" style="--value:63%"></span>
          </div>
          <div class="chart-labels"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span></div>
        </div>
      </article>
      <article class="panel ai-card">
        <p class="eyebrow">AI RECOMMENDATION</p>
        <h2>Scale invoice automation across global entities.</h2>
        <p>Matching accuracy reached 99.1%. Expanding this workflow could reclaim an additional 210 hours per month.</p>
        <button class="primary-btn" data-action="recommendation">View recommendation</button>
      </article>
      <section class="bottom-grid">
        <article class="panel">
          <div class="panel-heading"><h2>Critical workflows</h2><button class="ghost-btn" data-view-link="automation">View all</button></div>
          <table>
            <thead><tr><th>WORKFLOW</th><th>OWNER</th><th>RUNS</th><th>STATUS</th></tr></thead>
            <tbody>
              <tr><td class="record-title">Lead qualification</td><td>CRM</td><td>8,342</td><td><span class="badge">Live</span></td></tr>
              <tr><td class="record-title">Invoice validation</td><td>Finance</td><td>4,124</td><td><span class="badge">Live</span></td></tr>
              <tr><td class="record-title">Talent screening</td><td>HR</td><td>1,248</td><td><span class="badge review">Review</span></td></tr>
            </tbody>
          </table>
        </article>
        <article class="panel">
          <div class="panel-heading"><h2>Pending approvals</h2><span>23 total</span></div>
          <div class="approval-list">
            <div class="approval"><span>$</span><div><strong>Cloud capacity increase</strong><small>Finance | 2h ago</small></div><span class="amount">$21.4k</span></div>
            <div class="approval"><span>HR</span><div><strong>Enterprise offer</strong><small>Talent | 3h ago</small></div><span class="amount">Review</span></div>
            <div class="approval"><span>AI</span><div><strong>CRM model rollout</strong><small>Automation | 5h ago</small></div><span class="amount">96.8%</span></div>
          </div>
        </article>
      </section>
    </section>`;
}

function automation() {
  return `${heading("automation")}${metricCards("automation")}
    <section class="module-layout">
      <article class="panel">
        <div class="panel-heading"><h2>Running workflows</h2><button class="ghost-btn" id="add-automation">+ New</button></div>
        <div class="flow-list">${workflows.map(([name, detail, score, on], index) => `
          <div class="flow-row">
            <span class="flow-symbol">${index + 1}</span>
            <div><strong>${name}</strong><small>${detail}</small></div>
            <span class="confidence">${score}</span>
            <button class="switch ${on ? "on" : ""}" data-toggle="${name}" aria-label="Toggle ${name}"></button>
          </div>`).join("")}
        </div>
      </article>
      <article class="panel">
        <div class="panel-heading"><h2>Flow coverage</h2><span>by area</span></div>
        <div class="stacked-bars">
          <div class="bar-row"><header><span>CRM & Sales</span><strong>92%</strong></header><div class="progress"><span style="width:92%"></span></div></div>
          <div class="bar-row"><header><span>Finance</span><strong>81%</strong></header><div class="progress"><span style="width:81%"></span></div></div>
          <div class="bar-row"><header><span>Talent & HR</span><strong>63%</strong></header><div class="progress"><span style="width:63%"></span></div></div>
        </div>
      </article>
    </section>`;
}

function recordsPage(view) {
  const headings = {
    crm: ["ACCOUNT / SOLUTION", "VALUE", "STAGE", "SIGNAL"],
    people: ["ROLE / TEAM", "PIPELINE", "STAGE", "SIGNAL"],
    finance: ["DOCUMENT / COST CENTRE", "AMOUNT", "STATE", "SIGNAL"],
    analytics: ["MODEL / SOURCES", "ACCURACY", "STATE", "SIGNAL"]
  };
  const query = search.value.trim().toLowerCase();
  const crmSelection = view === "crm" && activeCrmMetric ? crmDrilldowns[activeCrmMetric] : null;
  const allRecords = crmSelection ? crmSelection.records : moduleRecords[view];
  const records = allRecords.filter(row => row.join(" ").toLowerCase().includes(query));
  const tableTitle = crmSelection ? crmSelection.title : `${pageMeta[view][0]} records`;
  const tableNote = crmSelection ? crmSelection.note : `${records.length} displayed`;
  return `${heading(view)}${metricCards(view)}
    <section class="module-layout">
      <article class="panel">
        <div class="panel-heading table-heading">
          <div><h2>${tableTitle}</h2><span>${tableNote}</span></div>
          ${crmSelection ? `<button class="ghost-btn" data-reset-crm>View full pipeline</button>` : `<span>${records.length} displayed</span>`}
        </div>
        <table class="large-table">
          <thead><tr>${headings[view].map(label => `<th>${label}</th>`).join("")}</tr></thead>
          <tbody>${records.length ? records.map(row => `
            <tr><td><span class="record-title">${row[0]}</span><span class="record-subtitle">${row[1]}</span></td>
            <td>${row[2]}</td><td>${row[3]}</td><td><span class="badge ${row[4] === "active" ? "" : row[4]}">${row[4]}</span></td></tr>`).join("") : `<tr><td class="empty-filter" colspan="4">No records match "${search.value}".</td></tr>`}
          </tbody>
        </table>
      </article>
      <article class="panel ai-card">
        <p class="eyebrow">CONNECTED INTELLIGENCE</p>
        <h2>${insightFor(view).title}</h2>
        <p>${insightFor(view).copy}</p>
        <button class="primary-btn" data-action="insight">Explore insight</button>
      </article>
    </section>`;
}

function insightFor(view) {
  return {
    crm: { title: "Seven accounts show expansion intent.", copy: "Usage and interaction signals suggest a personalized outreach sequence could lift pipeline by $184k." },
    people: { title: "Shortlist quality is trending upward.", copy: "AI screening reduced time-to-interview by 32% while keeping human review in every offer decision." },
    finance: { title: "Cash position remains healthy.", copy: "Automated matching has cleared 94% of invoices and identified two duplicate vendor charges for review." },
    analytics: { title: "Decisions move at live-data speed.", copy: "Connect CRM and service events to improve demand forecasting accuracy by an estimated 2.8 points." }
  }[view];
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  }[char]));
}

function chatPage() {
  const query = search.value.trim().toLowerCase();
  const channels = chatDirectory.filter(item => item.type === "channel" && item.name.toLowerCase().includes(query));
  const people = chatDirectory.filter(item => item.type === "person" &&
    `${item.name} ${item.role}`.toLowerCase().includes(query));
  const selected = chatDirectory.find(item => item.id === activeChatId) || chatDirectory[0];
  const messages = chatThreads[selected.id] || [];
  return `${heading("chat")}
    <section class="chat-shell">
      <aside class="chat-directory" aria-label="Conversations">
        <button class="new-message" data-chat-new>+ New message</button>
        <p class="chat-label">CHANNELS</p>
        <div class="chat-targets">${channels.map(item => chatTarget(item)).join("") || `<p class="chat-empty">No channels found</p>`}</div>
        <p class="chat-label">PEOPLE</p>
        <div class="chat-targets">${people.map(item => chatTarget(item)).join("") || `<p class="chat-empty">No people found</p>`}</div>
      </aside>
      <article class="conversation">
        <header class="conversation-header">
          <div class="conversation-identity">
            <span class="conversation-avatar">${selected.type === "channel" ? "#" : initials(selected.name)}</span>
            <div>
              <h2>${selected.name}</h2>
              <p>${selected.type === "channel" ? `${selected.meta} | Organization channel` : `${selected.role} | ${selected.status}`}</p>
            </div>
          </div>
          <button class="ghost-btn" data-chat-call>Start huddle</button>
        </header>
        <div class="message-stream" aria-live="polite">
          ${messages.length ? messages.map(message => `
            <div class="message ${message.author === "Nikhil" ? "mine" : ""}">
              <span class="message-avatar">${message.initials}</span>
              <div><header><strong>${message.author}</strong><time>${message.time}</time></header><p>${escapeHtml(message.body)}</p></div>
            </div>`).join("") : `<div class="empty-chat"><strong>Start the conversation</strong><p>Send a message to ${selected.name}.</p></div>`}
        </div>
        <form class="chat-composer" id="chat-composer">
          <button class="attach-btn" type="button" data-chat-attach aria-label="Attach file">+</button>
          <label class="sr-only" for="chat-message">Message</label>
          <input id="chat-message" name="message" required autocomplete="off" placeholder="Message ${selected.type === "channel" ? `#${selected.name}` : selected.name}">
          <button class="send-btn" type="submit">Send</button>
        </form>
      </article>
      <aside class="online-team" aria-label="Online teammates">
        <div class="panel-heading"><h2>Available now</h2><span>3 online</span></div>
        ${chatDirectory.filter(item => item.status === "online").map(item => `
          <button class="online-person" data-chat-target="${item.id}">
            <span class="presence online"></span>
            <span><strong>${item.name}</strong><small>${item.role}</small></span>
          </button>`).join("")}
        <div class="chat-notice">
          <p class="eyebrow">SECURE MESSAGING</p>
          <strong>Organization-wide collaboration</strong>
          <p>Messages remain within your company workspace.</p>
        </div>
      </aside>
    </section>`;
}

function chatTarget(item) {
  const selected = item.id === activeChatId;
  return `<button class="chat-target ${selected ? "selected" : ""}" data-chat-target="${item.id}">
    <span class="${item.type === "person" ? `presence ${item.status}` : "channel-mark"}">${item.type === "channel" ? "#" : ""}</span>
    <span><strong>${item.name}</strong><small>${item.type === "channel" ? item.meta : item.role}</small></span>
    ${item.unread ? `<b>${item.unread}</b>` : ""}
  </button>`;
}

function accessPage() {
  const query = search.value.trim().toLowerCase();
  const members = teamMembers.filter(member =>
    `${member.name} ${member.email} ${member.team} ${roles[member.role].label}`.toLowerCase().includes(query));
  return `${heading("access")}
    <section class="access-summary" aria-label="Access summary">
      <article><span>Total members</span><strong>284</strong><small>Across 6 teams</small></article>
      <article><span>Administrators</span><strong>3</strong><small>Full workspace access</small></article>
      <article><span>Managers</span><strong>22</strong><small>Scoped operations access</small></article>
      <article><span>Invites pending</span><strong>5</strong><small>Awaiting sign-in</small></article>
    </section>
    <section class="access-grid">
      <article class="panel access-table-panel">
        <div class="panel-heading table-heading">
          <div><h2>Team member access</h2><span>Set the assigned team and system role for each user.</span></div>
          <button class="primary-btn" data-invite-member>+ Invite member</button>
        </div>
        <div class="access-table" role="table">
          <div class="access-row access-head" role="row">
            <span>MEMBER</span><span>TEAM</span><span>ROLE</span><span>ACCESS</span>
          </div>
          ${members.length ? members.map(member => memberAccessRow(member)).join("") : `<p class="empty-filter">No members match "${escapeHtml(search.value)}".</p>`}
        </div>
      </article>
      <aside class="panel permission-panel">
        <p class="eyebrow">ROLE PERMISSIONS</p>
        ${Object.entries(roles).map(([key, role]) => `
          <section class="permission-card">
            <strong>${role.label}</strong>
            <p>${role.allowed.map(area => pageMeta[area][0]).join(", ")}</p>
            <span>${role.canDeploy ? "Can deploy workflows" : "No deployment access"}</span>
          </section>`).join("")}
      </aside>
    </section>`;
}

function memberAccessRow(member) {
  return `<div class="access-row" role="row" data-member-id="${member.id}">
    <div class="member-profile">
      <span class="avatar">${initials(member.name)}</span>
      <span><strong>${member.name}</strong><small>${member.email}</small></span>
    </div>
    <label class="sr-only" for="team-${member.id}">Team for ${member.name}</label>
    <select id="team-${member.id}" data-member-team="${member.id}">${teams.map(team => `<option ${member.team === team ? "selected" : ""}>${team}</option>`).join("")}</select>
    <label class="sr-only" for="member-role-${member.id}">Role for ${member.name}</label>
    <select id="member-role-${member.id}" data-member-role="${member.id}">${Object.entries(roles).map(([key, role]) => `<option value="${key}" ${member.role === key ? "selected" : ""}>${role.label}</option>`).join("")}</select>
    <div class="member-access"><span class="badge ${member.status === "Invited" ? "pending" : ""}">${member.status}</span><small>${roles[member.role].allowed.length} modules</small></div>
  </div>`;
}

function initials(name) {
  return name.split(" ").map(part => part[0]).join("").slice(0, 2).toUpperCase();
}

function canAccess(view) {
  return roles[currentUser.role].allowed.includes(view);
}

function updateAccountControls() {
  const role = roles[currentUser.role];
  document.querySelector("#profile-name").textContent = currentUser.name;
  document.querySelector("#profile-role").textContent = role.label;
  document.querySelector(".user-card .avatar").textContent = initials(currentUser.name);
  document.querySelector("#account-email").textContent = currentUser.email;
  roleSelect.value = currentUser.role;
  deployButton.disabled = !role.canDeploy;
  deployButton.title = role.canDeploy ? "" : "Available to administrators and operations managers";
  document.querySelectorAll("#module-nav [data-view]").forEach(button => {
    const restricted = !role.allowed.includes(button.dataset.view);
    button.disabled = restricted;
    button.classList.toggle("restricted", restricted);
    button.title = restricted ? `Unavailable for ${role.label}` : "";
  });
}

function render(view = currentView) {
  currentView = canAccess(view) ? view : "dashboard";
  content.innerHTML = currentView === "dashboard" ? dashboard() : currentView === "automation" ? automation() : currentView === "chat" ? chatPage() : currentView === "access" ? accessPage() : recordsPage(currentView);
  document.querySelectorAll(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.view === currentView));
  updateAccountControls();
  document.body.classList.remove("menu-open");
}

function toast(message) {
  const element = document.querySelector("#toast");
  element.textContent = message;
  element.classList.remove("hidden");
  clearTimeout(toast.timeout);
  toast.timeout = setTimeout(() => element.classList.add("hidden"), 2800);
}

function openModal() {
  if (!roles[currentUser.role].canDeploy) {
    toast("Your role does not have workflow deployment access.");
    return;
  }
  document.querySelector("#modal-backdrop").classList.remove("hidden");
  document.querySelector("#deploy-form input").focus();
}

document.querySelector("#module-nav").addEventListener("click", event => {
  const button = event.target.closest("[data-view]");
  if (button) {
    if (button.dataset.view === "chat") search.value = "";
    render(button.dataset.view);
  }
});

content.addEventListener("click", event => {
  const viewLink = event.target.closest("[data-view-link]");
  const action = event.target.closest("[data-action]");
  const toggle = event.target.closest("[data-toggle]");
  const crmMetric = event.target.closest("[data-crm-metric]");
  const resetCrm = event.target.closest("[data-reset-crm]");
  const chatTargetButton = event.target.closest("[data-chat-target]");
  if (viewLink) render(viewLink.dataset.viewLink);
  if (action) toast("Insight ready: proposed workflow queued for review.");
  if (toggle) {
    toggle.classList.toggle("on");
    toast(`${toggle.dataset.toggle} ${toggle.classList.contains("on") ? "activated" : "paused"}.`);
  }
  if (crmMetric) {
    activeCrmMetric = crmMetric.dataset.crmMetric;
    search.value = "";
    render("crm");
  }
  if (resetCrm) {
    activeCrmMetric = "";
    render("crm");
  }
  if (chatTargetButton) {
    activeChatId = chatTargetButton.dataset.chatTarget;
    render("chat");
  }
  if (event.target.closest("[data-chat-new]")) toast("Choose any teammate to begin a new conversation.");
  if (event.target.closest("[data-chat-call]")) toast(`Huddle ready for ${chatDirectory.find(item => item.id === activeChatId).name}.`);
  if (event.target.closest("[data-chat-attach]")) toast("Attachment picker ready.");
  if (event.target.closest("[data-invite-member]")) toast("Invitation form ready for a new team member.");
  if (event.target.closest("#add-automation")) openModal();
});

content.addEventListener("change", event => {
  const teamControl = event.target.closest("[data-member-team]");
  const roleControl = event.target.closest("[data-member-role]");
  if (!canAccess("access")) return;
  if (teamControl) {
    const member = teamMembers.find(item => item.id === teamControl.dataset.memberTeam);
    member.team = teamControl.value;
    render("access");
    toast(`${member.name} assigned to ${member.team}.`);
  }
  if (roleControl) {
    const member = teamMembers.find(item => item.id === roleControl.dataset.memberRole);
    member.role = roleControl.value;
    render("access");
    toast(`${member.name} role updated to ${roles[member.role].label}.`);
  }
});

content.addEventListener("submit", event => {
  if (event.target.id !== "chat-composer") return;
  event.preventDefault();
  const input = event.target.elements.message;
  const message = input.value.trim();
  if (!message) return;
  chatThreads[activeChatId].push({ author: "Nikhil", initials: "NK", time: "Now", body: message });
  render("chat");
  const stream = content.querySelector(".message-stream");
  if (stream) stream.scrollTop = stream.scrollHeight;
});

search.addEventListener("input", () => {
  if (["crm", "people", "finance", "analytics", "chat", "access"].includes(currentView)) render();
});

accountTrigger.addEventListener("click", () => {
  const expanded = accountPanel.classList.toggle("hidden") === false;
  accountTrigger.setAttribute("aria-expanded", String(expanded));
});
roleSelect.addEventListener("change", event => {
  currentUser.role = event.target.value;
  accountPanel.classList.add("hidden");
  accountTrigger.setAttribute("aria-expanded", "false");
  render();
  toast(`Role changed to ${roles[currentUser.role].label}.`);
});
document.querySelector("#logout-button").addEventListener("click", () => {
  accountPanel.classList.add("hidden");
  accountTrigger.setAttribute("aria-expanded", "false");
  document.querySelector(".app-shell").setAttribute("aria-hidden", "true");
  authScreen.classList.remove("hidden");
  document.querySelector("#login-form input[name='email']").focus();
});
document.querySelector("#login-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.target);
  const email = form.get("email").trim();
  const localPart = email.split("@")[0].split(".")[0] || "User";
  currentUser = {
    name: localPart.charAt(0).toUpperCase() + localPart.slice(1),
    email,
    role: form.get("role")
  };
  authScreen.classList.add("hidden");
  document.querySelector(".app-shell").removeAttribute("aria-hidden");
  currentView = "dashboard";
  search.value = "";
  render("dashboard");
  toast(`Welcome, ${currentUser.name}. Signed in as ${roles[currentUser.role].label}.`);
});
document.querySelector("#menu-toggle").addEventListener("click", () => document.body.classList.toggle("menu-open"));
document.querySelector("#open-deploy").addEventListener("click", openModal);
document.querySelector("#close-modal").addEventListener("click", () => document.querySelector("#modal-backdrop").classList.add("hidden"));
document.querySelector("#modal-backdrop").addEventListener("click", event => {
  if (event.target.id === "modal-backdrop") event.currentTarget.classList.add("hidden");
});
document.querySelector("#deploy-form").addEventListener("submit", event => {
  event.preventDefault();
  document.querySelector("#modal-backdrop").classList.add("hidden");
  event.target.reset();
  toast("Workflow queued for secure deployment.");
});

render();
