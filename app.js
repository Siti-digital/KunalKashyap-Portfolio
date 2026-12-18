const FEATURED_LINKS = {
  toolUrl: "https://drive.google.com/file/d/1umszJDGb9N9osceSymzy62WmWZL3cuiC/view?usp=drivesdk",
  tutorialUrl: "https://youtu.be/ujmKYgOe3CY"
};

const REPOSITORIES = [
  {
    name: "Campus2Job",
    displayName: "Campus2Job",
    description:
      "Platform connecting students from every college in India with startups hiring for skill — featuring a resume builder, quest-style onboarding, skill-matched jobs, and online assessments.",
    language: "JavaScript",
    isPrivate: true,
    isFork: false,
    featured: true,
    url: "https://github.com/Siti-digital/Campus2Job",
    liveUrl: "https://www.campus2job.com",
    liveLabel: "www.campus2job.com"
  },
  {
    name: "Linkedin-Scraper-Agentic-AI",
    displayName: "LinkedIn Scraper Agentic AI",
    description:
      "Agentic desktop app for the IIT Gandhinagar Placement Cell that browses LinkedIn feeds at human speed, classifies hiring posts (Types A–E), deduplicates contacts to Google Sheets, and comments automatically.",
    language: "Python",
    isPrivate: true,
    isFork: false,
    featured: true,
    url: "https://github.com/Siti-digital/Linkedin-Scraper-Agentic-AI"
  },
  {
    name: "EMG-Controlled-Bicep-Movement-Game",
    displayName: "EMG-Controlled Bicep Movement Game",
    description:
      "Real-time Surface Electromyography (sEMG) 3D weightlifting game using a BioRadio wearable sensor, Python DSP bridge streaming 50 Hz over UDP, two-point per-load calibration, and Unity 6.",
    language: "Python / Unity",
    isPrivate: false,
    isFork: false,
    featured: true,
    url: "https://github.com/Siti-digital/EMG-Controlled-Bicep-Movement-Game"
  },
  {
    name: "Loan-Default-Risk-Predictor",
    displayName: "Loan Default Risk Predictor",
    description:
      "Macro stress testing on retail loan defaults (ES 335 Machine Learning, IIT Gandhinagar) evaluating whether macroeconomic conditions at origination improve default prediction.",
    language: "Jupyter Notebook",
    isPrivate: false,
    isFork: false,
    featured: true,
    url: "https://github.com/Siti-digital/Loan-Default-Risk-Predictor",
    liveUrl: "https://siti-digital.github.io/Loan-Default-Risk-Predictor/",
    liveLabel: "Project Site"
  },
  {
    name: "STTAI_MachineHackers_Assignment4",
    displayName: "UrbanNest Rent Predictor (STTAI)",
    description:
      "Dynamic house rent prediction MLOps pipeline for Mumbai, Pune, Delhi, and Hisar built for Software Tools and Techniques for AI.",
    language: "Jupyter Notebook",
    isPrivate: false,
    isFork: false,
    featured: true,
    url: "https://github.com/Siti-digital/STTAI_MachineHackers_Assignment4",
    liveUrl: "https://huggingface.co/spaces/Siti-digital/urbannest-rent-predictor",
    liveLabel: "Live Space"
  },
  {
    name: "Campus2Job-employees",
    displayName: "Campus2Job Employees",
    description:
      "Internal agentic AI operations software designed for the Campus2Job team covering mass mailing, databasing, financial statements, and funding discovery.",
    language: "Agentic AI",
    isPrivate: true,
    isFork: false,
    featured: true,
    url: "https://github.com/Siti-digital/Campus2Job-employees"
  },
  {
    name: "Undergrad",
    displayName: "Undergrad",
    description:
      "Web application tracking student progress in online courses and predicting the likelihood of dropping out.",
    language: "Python",
    isPrivate: false,
    isFork: false,
    featured: false,
    url: "https://github.com/Siti-digital/Undergrad"
  },
  {
    name: "Python-projects",
    displayName: "Python Projects",
    description: "Collection of useful Python utility projects and scripts.",
    language: "Python",
    isPrivate: false,
    isFork: false,
    featured: false,
    url: "https://github.com/Siti-digital/Python-projects"
  },
  {
    name: "HangmanGUI",
    displayName: "Hangman GUI",
    description:
      "Classic word-guessing desktop game with a 1,000-word dictionary, clue descriptions, and a 10-life challenge.",
    language: "Python",
    isPrivate: false,
    isFork: false,
    featured: false,
    url: "https://github.com/Siti-digital/HangmanGUI"
  },
  {
    name: "Chatbot-GUI",
    displayName: "Chatbot GUI",
    description:
      "Rule-based conversational chatbot with a desktop graphical user interface for interactive tasks.",
    language: "Python",
    isPrivate: false,
    isFork: false,
    featured: false,
    url: "https://github.com/Siti-digital/Chatbot-GUI"
  },
  {
    name: "GUI_Calculator",
    displayName: "GUI Calculator",
    description:
      "Graphical user interface calculator built in Python for everyday arithmetic.",
    language: "Python",
    isPrivate: false,
    isFork: false,
    featured: false,
    url: "https://github.com/Siti-digital/GUI_Calculator"
  },
  {
    name: "GUI-py-projects",
    displayName: "GUI Py Projects",
    description:
      "Early Python GUI experiments including a calculator prototype and rectangle measurement utility.",
    language: "Python",
    isPrivate: true,
    isFork: false,
    featured: false,
    url: "https://github.com/Siti-digital/GUI-py-projects"
  },
  {
    name: "ROCK-PAPER-SCISSOR",
    displayName: "Rock Paper Scissor",
    description: "Interactive Rock-Paper-Scissors game written in Python.",
    language: "Python",
    isPrivate: false,
    isFork: false,
    featured: false,
    url: "https://github.com/Siti-digital/ROCK-PAPER-SCISSOR"
  },
  {
    name: "Tic-Tac-Toe",
    displayName: "Tic-Tac-Toe",
    description: "Classic Tic-Tac-Toe game implemented in Python.",
    language: "Python",
    isPrivate: false,
    isFork: false,
    featured: false,
    url: "https://github.com/Siti-digital/Tic-Tac-Toe"
  },
  {
    name: "Prime-Number-Check",
    displayName: "Prime Number Check",
    description: "Lightweight prime number verification utility written in Python.",
    language: "Python",
    isPrivate: false,
    isFork: false,
    featured: false,
    url: "https://github.com/Siti-digital/Prime-Number-Check"
  },
  {
    name: "HFTENGINE",
    displayName: "HFTENGINE",
    description:
      "Replay console for hftbacktest market-making backtests on recorded Binance Futures order book and latency data.",
    language: "TypeScript",
    isPrivate: false,
    isFork: true,
    featured: false,
    url: "https://github.com/Siti-digital/HFTENGINE"
  },
  {
    name: "OmniRoute",
    displayName: "OmniRoute",
    description:
      "MIT-licensed AI gateway routing across 375+ providers and 1,400+ models with quota-aware fallback.",
    language: "TypeScript",
    isPrivate: false,
    isFork: true,
    featured: false,
    url: "https://github.com/Siti-digital/OmniRoute",
    liveUrl: "https://omniroute.online",
    liveLabel: "Website"
  },
  {
    name: "paperclipai",
    displayName: "paperclipai",
    description: "Open-source workspace application for managing AI agents at work.",
    language: "TypeScript",
    isPrivate: false,
    isFork: true,
    featured: false,
    url: "https://github.com/Siti-digital/paperclipai",
    liveUrl: "https://paperclip.ing",
    liveLabel: "Website"
  },
  {
    name: "freellmapi",
    displayName: "freellmapi",
    description:
      "OpenAI-compatible LLM routing endpoint across free providers with automatic failover.",
    language: "TypeScript",
    isPrivate: false,
    isFork: true,
    featured: false,
    url: "https://github.com/Siti-digital/freellmapi",
    liveUrl: "https://freellmapi.co",
    liveLabel: "Website"
  },
  {
    name: "QuantBooks",
    displayName: "QuantBooks",
    description: "Curated quantitative finance literature and reference collection.",
    language: "Reference",
    isPrivate: false,
    isFork: true,
    featured: false,
    url: "https://github.com/Siti-digital/QuantBooks"
  },
  {
    name: "TradingBooks",
    displayName: "TradingBooks",
    description: "Curated quantitative trading and market microstructure reference collection.",
    language: "Reference",
    isPrivate: false,
    isFork: true,
    featured: false,
    url: "https://github.com/Siti-digital/TradingBooks"
  }
];

const LOCK_ICON = `
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
`;

const EXTERNAL_ICON = `
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
`;

function shortGithubPath(url) {
  return url.replace(/^https?:\/\//, "");
}

function renderRepoLink(repo) {
  const pathText = shortGithubPath(repo.url);
  if (repo.isPrivate) {
    // Private repo: show link text, explicitly NOT clickable
    return `
      <span class="repo-link repo-link--private" aria-disabled="true" title="Private repository — link disabled">
        ${LOCK_ICON}
        <span>${pathText}</span>
      </span>
    `;
  }
  return `
    <a class="repo-link repo-link--public" href="${repo.url}" target="_blank" rel="noopener noreferrer">
      <span>${pathText}</span>
      ${EXTERNAL_ICON}
    </a>
  `;
}

function renderVisibilityBadge(repo) {
  if (repo.isPrivate) {
    return `<span class="badge badge--private">${LOCK_ICON} PRIVATE</span>`;
  }
  return `<span class="badge badge--public">PUBLIC</span>`;
}

function renderFeaturedBuilds() {
  const container = document.getElementById("featured-grid");
  const featured = REPOSITORIES.filter((r) => r.featured);

  container.innerHTML = featured
    .map(
      (repo) => `
      <article class="build-card bracket-box">
        <div>
          <div class="build-top">
            <h3 class="build-title">${repo.displayName}</h3>
            ${renderVisibilityBadge(repo)}
          </div>
          <p class="build-desc">${repo.description}</p>
        </div>
        <div>
          <div class="build-meta" style="margin-bottom: 12px;">
            ${repo.language ? `<span class="badge badge--lang">${repo.language}</span>` : ""}
          </div>
          <div class="build-links">
            ${renderRepoLink(repo)}
            ${
              repo.liveUrl
                ? `<a class="demo-link" href="${repo.liveUrl}" target="_blank" rel="noopener noreferrer">${repo.liveLabel || "Live"} &#8599;</a>`
                : ""
            }
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

let activeFilter = "original";
let searchQuery = "";

function updateCounts() {
  document.getElementById("count-original").textContent = REPOSITORIES.filter((r) => !r.isFork).length;
  document.getElementById("count-all").textContent = REPOSITORIES.length;
  document.getElementById("count-public").textContent = REPOSITORIES.filter((r) => !r.isPrivate).length;
  document.getElementById("count-private").textContent = REPOSITORIES.filter((r) => r.isPrivate).length;
  document.getElementById("count-forks").textContent = REPOSITORIES.filter((r) => r.isFork).length;
}

function renderRepositoryList() {
  const listEl = document.getElementById("repo-list");
  const query = searchQuery.trim().toLowerCase();

  const filtered = REPOSITORIES.filter((repo) => {
    if (activeFilter === "original" && repo.isFork) return false;
    if (activeFilter === "public" && repo.isPrivate) return false;
    if (activeFilter === "private" && !repo.isPrivate) return false;
    if (activeFilter === "forks" && !repo.isFork) return false;

    if (!query) return true;
    const haystack = `${repo.name} ${repo.displayName} ${repo.description} ${repo.language || ""}`.toLowerCase();
    return haystack.includes(query);
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="repo-empty">No matching repositories found.</div>`;
    return;
  }

  listEl.innerHTML = filtered
    .map(
      (repo) => `
      <div class="repo-row">
        <div class="repo-row-main">
          <div class="repo-row-title-line">
            <span class="repo-row-name">${repo.name}</span>
            ${renderVisibilityBadge(repo)}
            ${repo.language ? `<span class="badge badge--lang">${repo.language}</span>` : ""}
            ${repo.isFork ? `<span class="badge badge--lang">FORK</span>` : ""}
          </div>
          <p class="repo-row-desc">${repo.description}</p>
          ${renderRepoLink(repo)}
        </div>
        <div class="repo-row-actions">
          ${
            repo.liveUrl
              ? `<a class="demo-link" href="${repo.liveUrl}" target="_blank" rel="noopener noreferrer">${repo.liveLabel || "Live"} &#8599;</a>`
              : ""
          }
        </div>
      </div>
    `
    )
    .join("");
}

function setupFilters() {
  const pills = document.querySelectorAll(".filter-pill");
  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => {
        p.classList.remove("is-active");
        p.setAttribute("aria-selected", "false");
      });
      pill.classList.add("is-active");
      pill.setAttribute("aria-selected", "true");
      activeFilter = pill.dataset.filter;
      renderRepositoryList();
    });
  });

  const searchInput = document.getElementById("repo-search");
  searchInput.addEventListener("input", (event) => {
    searchQuery = event.target.value;
    renderRepositoryList();
  });
}

function setupCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        const originalText = btn.textContent;
        btn.textContent = "Copied";
        btn.classList.add("is-copied");
        setTimeout(() => {
          btn.textContent = originalText;
          btn.classList.remove("is-copied");
        }, 1600);
      } catch {
        // Clipboard permission unavailable
      }
    });
  });
}

function setupFeaturedLinks() {
  const toolLink = document.getElementById("featured-tool-link");
  const tutorialLink = document.getElementById("featured-tutorial-link");
  const statusEl = document.getElementById("featured-link-status");

  const wireLink = (el, url, label) => {
    if (!el) return;
    if (url) {
      el.setAttribute("href", url);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
      return;
    }

    el.addEventListener("click", (event) => {
      event.preventDefault();
      if (statusEl) {
        statusEl.textContent = `// ${label} link pending assignment`;
        setTimeout(() => {
          statusEl.textContent = "";
        }, 2500);
      }
    });
  };

  wireLink(toolLink, FEATURED_LINKS.toolUrl, "Linkedin Scraper Agentic AI");
  wireLink(tutorialLink, FEATURED_LINKS.tutorialUrl, "Tutorial");
}

function setupThemeToggle() {
  const root = document.documentElement;
  const saved = localStorage.getItem("kk-theme-v2");
  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  }

  const toggle = document.getElementById("theme-toggle");
  toggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("kk-theme-v2", next);
  });
}

function initAnalystCanvas() {
  const canvas = document.getElementById("analyst-bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  const pointer = { x: -9999, y: -9999 };
  const nodes = [];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.min(64, Math.max(28, Math.floor((width * height) / 24000)));
    while (nodes.length < targetCount) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        r: Math.random() < 0.2 ? 2.2 : 1.4,
        accent: Math.random() < 0.32
      });
    }
    if (nodes.length > targetCount) {
      nodes.length = targetCount;
    }
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const lineRgb = isLight ? "2, 132, 199" : "56, 189, 248";
    const nodeBase = isLight ? "rgba(71, 85, 105, 0.35)" : "rgba(148, 163, 184, 0.38)";
    const nodeAccent = isLight ? "rgba(2, 132, 199, 0.55)" : "rgba(56, 189, 248, 0.65)";

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!prefersReduced) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dx = n.x - m.x;
        const dy = n.y - m.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 135) {
          const alpha = (1 - dist / 135) * (isLight ? 0.14 : 0.18);
          ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }

      const pdx = n.x - pointer.x;
      const pdy = n.y - pointer.y;
      const pDist = Math.hypot(pdx, pdy);
      if (pDist < 175) {
        const alpha = (1 - pDist / 175) * (isLight ? 0.25 : 0.34);
        ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.stroke();
      }

      ctx.fillStyle = n.accent ? nodeAccent : nodeBase;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!prefersReduced) {
      requestAnimationFrame(drawFrame);
    }
  }

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });
  window.addEventListener("mouseleave", () => {
    pointer.x = -9999;
    pointer.y = -9999;
  });

  resize();
  drawFrame();
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  setupThemeToggle();
  initAnalystCanvas();
  setupFeaturedLinks();
  setupCopyButtons();
  updateCounts();
  renderFeaturedBuilds();
  setupFilters();
  renderRepositoryList();
});
