const icons = {
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M6 3h12v18l-6-4-6 4V3z"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4V8z"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="18" cy="5" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="18" cy="19" r="2"/><path d="m8 11 8-5M8 13l8 5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m9 5 7 7-7 7"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>'
};

const categories = ["Top Stories", "Football", "Basketball", "Tennis", "Cricket", "Athletics", "Motorsport"];

const articles = [
  {
    id: "champions-night",
    category: "Football",
    kicker: "Champions League",
    title: "A night of drama, goals and unforgettable football",
    summary: "The quarter-final delivered tension from the first whistle to the final roar.",
    image: "assets/images/football-hero.jpg",
    alt: "Football player kicking a ball in a stadium",
    author: "Marcus Reid",
    initials: "MR",
    time: "18 min ago",
    featured: true
  },
  {
    id: "title-fight",
    category: "Boxing",
    kicker: "World Boxing",
    title: "Champion holds her nerve to keep the title",
    summary: "A tactical finish turned a tense contest into a career-defining win.",
    image: "assets/images/boxing.jpg",
    alt: "Boxer in a boxing ring",
    author: "Elena Ward",
    initials: "EW",
    time: "34 min ago"
  },
  {
    id: "basketball-comeback",
    category: "Basketball",
    kicker: "NBA",
    title: "Thunderous dunk sparks a stunning comeback",
    summary: "A fourth-quarter surge flipped the game with four minutes remaining.",
    image: "assets/images/basketball.jpg",
    alt: "Basketball player jumping toward the hoop",
    author: "Jordan Blake",
    initials: "JB",
    time: "42 min ago"
  },
  {
    id: "tennis-final",
    category: "Tennis",
    kicker: "ATP Tour",
    title: "Power and patience decide a five-set classic",
    summary: "The match turned on a breathtaking hold under championship pressure.",
    image: "assets/images/tennis.jpg",
    alt: "Tennis player hitting a forehand",
    author: "Sofia Grant",
    initials: "SG",
    time: "1 hr ago"
  },
  {
    id: "cricket-record",
    category: "Cricket",
    kicker: "International",
    title: "A record-breaking innings lights up the series",
    summary: "Clean striking and remarkable composure produced a historic afternoon.",
    image: "assets/images/cricket.jpg",
    alt: "Cricket batter on a professional field",
    author: "Nikhil Rao",
    initials: "NR",
    time: "2 hrs ago"
  },
  {
    id: "track-record",
    category: "Athletics",
    kicker: "Track & Field",
    title: "National record falls in a packed evening session",
    summary: "The lead changed in the final straight after a fearless start.",
    image: "assets/images/athletics.jpg",
    alt: "Sprinter racing on an outdoor track",
    author: "Amara Lewis",
    initials: "AL",
    time: "3 hrs ago"
  },
  {
    id: "motorsport-rain",
    category: "Motorsport",
    kicker: "Grand Prix",
    title: "Bold strategy wins the rain-hit grand prix",
    summary: "Changing conditions created one of the season's biggest surprises.",
    image: "assets/images/motorsport.jpg",
    alt: "Formula racing car speeding on a circuit",
    author: "Theo Miles",
    initials: "TM",
    time: "4 hrs ago"
  },
  {
    id: "stadium-atmosphere",
    category: "Football",
    kicker: "Matchday",
    title: "Inside the stadium where every match feels epic",
    summary: "The noise, the lights and the rituals that make matchday unforgettable.",
    image: "assets/images/stadium.jpg",
    alt: "Crowded football stadium under floodlights",
    author: "Marcus Reid",
    initials: "MR",
    time: "5 hrs ago"
  }
];

const state = {
  page: "home",
  category: "Top Stories",
  saved: new Set(JSON.parse(localStorage.getItem("pulse-saved") || "[]")),
  menuOpen: false,
  heroIndex: 0
};

const app = document.getElementById("app");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function getHashRoute() {
  const hash = location.hash.replace(/^#/, "");
  return hash || "/";
}

function navigate(path) {
  location.hash = path;
  window.scrollTo({ top: 0, behavior: "instant" });
}

function saveArticle(id) {
  state.saved.has(id) ? state.saved.delete(id) : state.saved.add(id);
  localStorage.setItem("pulse-saved", JSON.stringify([...state.saved]));
  showToast(state.saved.has(id) ? "Article saved" : "Removed from saved");
  render();
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 1800);
}

function topbar(title = "") {
  if (title) {
    return `
      <header class="page-header">
        <button class="icon-button" data-action="back" aria-label="Go back">${icons.arrow.replace('<path d="m9 5 7 7-7 7"/>', '<path d="m15 5-7 7 7 7"/>')}</button>
        <h1>${escapeHtml(title)}</h1>
        <button class="icon-button" data-action="search" aria-label="Search">${icons.search}</button>
      </header>`;
  }
  return `
    <header class="topbar">
      <button class="icon-button" data-action="menu" aria-label="Open menu">${icons.menu}</button>
      <a class="brand" href="#/" aria-label="Pulse Sports home"><span class="brand-mark">P</span>PULSE</a>
      <button class="icon-button" data-action="search" aria-label="Search">${icons.search}</button>
    </header>`;
}

function bottomNav(active) {
  const items = [
    ["home", "Home", icons.home],
    ["search", "Search", icons.search],
    ["saved", "Saved", icons.bookmark],
    ["account", "Account", icons.user]
  ];
  return `
    <nav class="bottom-nav" aria-label="Primary navigation">
      ${items.map(([id, label, icon]) => `
        <button class="nav-item ${active === id ? "active" : ""}" data-nav="${id}" aria-label="${label}">
          ${icon}<span>${label}</span>
        </button>`).join("")}
    </nav>`;
}

function menuDrawer() {
  return `
    <div class="menu-drawer ${state.menuOpen ? "open" : ""}" data-action="close-menu" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <aside class="drawer-panel" data-stop>
        <div class="drawer-head">
          <span class="brand"><span class="brand-mark">P</span>PULSE</span>
          <button class="icon-button" data-action="close-menu" aria-label="Close menu">${icons.close}</button>
        </div>
        ${["Top Stories", "Football", "Basketball", "Tennis", "Cricket", "Athletics", "Motorsport"].map(category =>
          `<button class="drawer-link" data-category="${escapeHtml(category)}"><span>${escapeHtml(category)}</span>${icons.arrow}</button>`
        ).join("")}
        <button class="drawer-link" data-support="about"><span>About Us</span>${icons.arrow}</button>
        <button class="drawer-link" data-support="advertise"><span>Advertise</span>${icons.arrow}</button>
        <button class="drawer-link" data-support="careers"><span>Careers</span>${icons.arrow}</button>
      </aside>
    </div>`;
}

function articleMeta(article, dark = false) {
  return `<div class="article-meta ${dark ? "dark" : ""}">
    <span>By ${escapeHtml(article.author)}</span><span>•</span><span>${escapeHtml(article.time)}</span>
  </div>`;
}

function renderHome() {
  const leadStories = [articles[0], articles[2], articles[6]];
  const lead = leadStories[state.heroIndex % leadStories.length];
  const trending = articles.slice(1, 4);
  const latest = articles.slice(4);
  return `
    <div class="app-shell">
      ${topbar()}
      ${menuDrawer()}
      <nav class="category-strip" aria-label="Sports categories">
        ${categories.map(category => `<button class="category-tab ${category === "Top Stories" ? "active" : ""}" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`).join("")}
      </nav>
      <main class="main-content">
        <div class="breaking"><span class="breaking-label">Update</span><p class="breaking-text">Champions League quarter-final headlines and latest reports</p></div>
        <section class="hero-carousel" aria-label="Breaking and major sports stories">
          <div class="hero" data-hero-slide>
            <a class="hero-link" href="#/article/${lead.id}">
              <div class="hero-media"><img src="${lead.image}" alt="${lead.alt}" /></div>
              <div class="hero-copy">
                <div class="kicker-row"><span class="kicker-dot"></span>Breaking News</div>
                <h1>${lead.title}</h1>
                <p class="hero-summary">${lead.summary}</p>
                ${articleMeta(lead)}
              </div>
            </a>
          </div>
          <button class="carousel-arrow carousel-prev" data-hero-prev aria-label="Previous breaking story">‹</button>
          <button class="carousel-arrow carousel-next" data-hero-next aria-label="Next breaking story">›</button>
          <div class="carousel-dots" role="tablist" aria-label="Breaking stories">
            ${leadStories.map((article, index) => `
              <button class="${index === state.heroIndex ? "active" : ""}" data-hero-dot="${index}" role="tab" aria-label="Show ${escapeHtml(article.title)}" aria-selected="${index === state.heroIndex}"></button>`).join("")}
          </div>
        </section>
        <section class="section">
          <div class="section-heading"><h2>Trending Now</h2><button data-category="Top Stories">View all</button></div>
          <div class="trend-list">
            ${trending.map(article => `
              <a class="trend-card" href="#/article/${article.id}">
                <img src="${article.image}" alt="${article.alt}" />
                <div class="trend-copy">
                  <div class="kicker-row">${article.category}</div>
                  <h3>${article.title}</h3>
                </div>
              </a>`).join("")}
          </div>
        </section>
        <section class="advertising-section" aria-labelledby="advertising-heading">
          <div class="section-heading">
            <h2 id="advertising-heading">Sponsored</h2>
            <span class="advertising-label">Advertisement</span>
          </div>
          <div class="advertising-grid">
            <aside class="ad-card ad-card-featured">
              <div class="ad-card-copy">
                <span>National Partner</span>
                <strong>Fuel your game</strong>
                <button type="button" data-ad-inquiry>View offer</button>
              </div>
              <div class="ad-card-art" aria-hidden="true">PULSE</div>
            </aside>
            <aside class="ad-card ad-card-compact">
              <div>
                <span>Advertisement</span>
                <strong>Premium placement 300 × 250</strong>
              </div>
              <button type="button" data-ad-inquiry aria-label="Advertise here">›</button>
            </aside>
            <aside class="ad-card ad-card-compact">
              <div>
                <span>Advertisement</span>
                <strong>Partner campaign 300 × 250</strong>
              </div>
              <button type="button" data-ad-inquiry aria-label="Advertise here">›</button>
            </aside>
          </div>
        </section>
        <section class="section">
          <div class="section-heading"><h2>Latest News</h2><button data-category="Top Stories">View all</button></div>
          <div class="latest-list">
            ${latest.map((article, index) => `
              ${index === 1 ? `<aside class="ad-slot"><div><strong>Advertise with Pulse</strong><span>Premium mobile placement • 320 × 100</span></div></aside>` : ""}
              <a class="latest-card ${index === 0 ? "featured" : ""}" href="#/article/${article.id}">
                <div class="story-copy">
                  <div>
                    <div class="kicker-row">${article.kicker}</div>
                    <h3>${article.title}</h3>
                  </div>
                  ${articleMeta(article, true)}
                </div>
                <div class="story-image"><img src="${article.image}" alt="${article.alt}" /></div>
              </a>`).join("")}
          </div>
        </section>
      </main>
      ${bottomNav("home")}
    </div>`;
}

function renderCategory(category) {
  const filtered = category === "Top Stories"
    ? articles
    : articles.filter(article => article.category === category);
  const visible = filtered.length ? filtered : [
    ...articles.slice(0, 3).map(article => ({ ...article, category }))
  ];
  return `
    <div class="app-shell">
      ${topbar(category)}
      ${menuDrawer()}
      <main class="main-content">
        <nav class="category-strip" style="top:62px">
          ${categories.map(item => `<button class="category-tab ${item === category ? "active" : ""}" data-category="${escapeHtml(item)}">${escapeHtml(item)}</button>`).join("")}
        </nav>
        <section class="section" style="padding-top:18px">
          <div class="latest-list">
            ${visible.map((article, index) => `
              ${index === 2 ? `<aside class="ad-slot"><div><strong>Advertise with Pulse</strong><span>Category sponsorship</span></div></aside>` : ""}
              <a class="latest-card ${index === 0 ? "featured" : ""}" href="#/article/${article.id}">
                <div class="story-copy">
                  <div><div class="kicker-row">${article.kicker}</div><h3>${article.title}</h3></div>
                  ${articleMeta(article, true)}
                </div>
                <div class="story-image"><img src="${article.image}" alt="${article.alt}" /></div>
              </a>`).join("")}
          </div>
        </section>
      </main>
      ${bottomNav("home")}
    </div>`;
}

function renderArticle(id) {
  const article = articles.find(item => item.id === id) || articles[0];
  const related = articles.filter(item => item.id !== article.id).slice(0, 4);
  const paragraphs = [
    `${article.summary} It was the kind of sporting moment that can change a season, a career or the memory of an entire support.`,
    `The atmosphere built steadily through the opening stages, with both teams and their supporters understanding exactly what was at stake. Every tackle, pass and decision carried extra weight.`,
    `As the contest moved toward its decisive phase, the tempo rose. The defining moment arrived under pressure, when skill and composure mattered more than anything else.`,
    `The result may dominate the headlines, but the performance behind it tells a wider story: preparation, belief and the ability to respond when the margin for error disappears.`,
    `Attention now turns to the next challenge. For the winner, the momentum is valuable. For the defeated, there is still time to regroup, adapt and fight back.`
  ];
  return `
    <div class="article-view">
      ${topbar(article.category)}
      <main>
        <div class="article-hero">
          <img src="${article.image}" alt="${article.alt}" />
          <div class="article-hero-copy">
            <div class="kicker-row"><span class="kicker-dot"></span>${article.kicker}</div>
            <h1>${article.title}</h1>
          </div>
        </div>
        <article class="article-body">
          <p class="article-summary">${article.summary}</p>
          <div class="article-author">
            <div class="avatar">${article.initials}</div>
            <div><strong>${article.author}</strong><span>Sports Correspondent • ${article.time}</span></div>
            <div class="article-actions">
              <button class="icon-button" data-share aria-label="Share article">${icons.share}</button>
              <button class="icon-button" data-save="${article.id}" aria-label="${state.saved.has(article.id) ? "Remove saved article" : "Save article"}">${icons.bookmark}</button>
            </div>
          </div>
          <div class="article-content">${paragraphs.map(paragraph => `<p>${paragraph}</p>`).join("")}</div>
        </article>
        <aside class="ad-slot"><div><strong>Pulse Partner</strong><span>Article placement • 320 × 100</span></div></aside>
        <section class="comments">
          <h2>Comments <span style="color:var(--muted);font-size:12px">3</span></h2>
          <form class="comment-form" data-comment-form>
            <input name="comment" aria-label="Write a comment" placeholder="Join the conversation..." required />
            <button aria-label="Post comment">${icons.send}</button>
          </form>
          <div class="comment"><div class="avatar">JL</div><div><strong>Jamie Lee</strong><time>12 min ago</time><p>What a finish. The pace of the match was incredible from start to finish.</p></div></div>
          <div class="comment"><div class="avatar">AK</div><div><strong>Alex Kim</strong><time>28 min ago</time><p>The final period completely changed the direction of the game.</p></div></div>
        </section>
        <section class="related-section">
          <h2>Related Stories</h2>
          <div class="related-grid">
            ${related.map(item => `
              <a class="related-card" href="#/article/${item.id}">
                <div class="related-image"><img src="${item.image}" alt="${item.alt}" /></div>
                <div><div class="kicker-row" style="color:var(--accent);margin:0;font-size:9px">${item.kicker}</div><h3>${item.title}</h3></div>
              </a>`).join("")}
          </div>
        </section>
      </main>
      ${bottomNav("home")}
    </div>`;
}

function renderSearch() {
  return `
    <div class="search-view">
      ${topbar("Search")}
      <main class="main-content">
        <div class="search-box">${icons.search}<input id="search-input" type="search" placeholder="Search sports news" aria-label="Search sports news" /></div>
        <div class="search-suggestions">
          <button data-search-term="Football">Football</button>
          <button data-search-term="Champions League">Champions League</button>
          <button data-search-term="NBA">NBA</button>
          <button data-search-term="Tennis">Tennis</button>
        </div>
        <div id="search-results">
          ${articles.slice(0, 5).map((article, index) => `
            <a class="latest-card ${index === 0 ? "featured" : ""}" href="#/article/${article.id}" style="margin:0 16px">
              <div class="story-copy"><div><div class="kicker-row">${article.kicker}</div><h3>${article.title}</h3></div>${articleMeta(article, true)}</div>
              <div class="story-image"><img src="${article.image}" alt="${article.alt}" /></div>
            </a>`).join("")}
        </div>
      </main>
      ${bottomNav("search")}
    </div>`;
}

function renderSaved() {
  const savedArticles = articles.filter(article => state.saved.has(article.id));
  return `
    <div class="saved-view">
      ${topbar("Saved")}
      <main class="main-content">
        ${savedArticles.length ? `<section class="section"><div class="latest-list">${savedArticles.map(article => `
          <a class="latest-card" href="#/article/${article.id}">
            <div class="story-copy"><div><div class="kicker-row">${article.kicker}</div><h3>${article.title}</h3></div>${articleMeta(article, true)}</div>
            <div class="story-image"><img src="${article.image}" alt="${article.alt}" /></div>
          </a>`).join("")}</div></section>` : `
          <div class="empty-state"><div><span style="font-size:38px">♡</span><h2>Nothing saved yet</h2><p>Stories you bookmark will appear here for easy access.</p></div></div>`}
      </main>
      ${bottomNav("saved")}
    </div>`;
}

function renderAccount() {
  return `
    <div class="account-view">
      ${topbar("Account")}
      <main>
        <div class="account-hero">
          <span class="brand"><span class="brand-mark">P</span>PULSE</span>
          <h1>Welcome back</h1>
          <p>Follow your teams and save your favourite stories.</p>
        </div>
        <div class="auth-panel">
          <div class="auth-tabs"><button class="active" data-auth-tab="login">Log In</button><button data-auth-tab="register">Register</button></div>
          <form data-auth-form>
            <div class="field"><label for="email">Email</label><input id="email" type="email" placeholder="you@example.com" required /></div>
            <div class="field"><label for="password">Password</label><input id="password" type="password" placeholder="••••••••" required /></div>
            <button class="primary-button" type="submit">Log In</button>
          </form>
          <div style="text-align:center;margin-top:10px"><button class="text-button" data-action="forgot">Forgot password?</button></div>
          <div class="account-links">
            <button data-support="partner"><span>Partner News Login</span>${icons.arrow}</button>
            <button data-support="advertise"><span>Advertise With Us</span>${icons.arrow}</button>
          </div>
        </div>
      </main>
      ${bottomNav("account")}
    </div>`;
}

function renderSupport(type) {
  const content = {
    about: ["About Pulse", "Pulse is a modern sports news prototype built for fast, mobile-first storytelling across football, basketball, tennis and more.", "We bring readers closer to the moments that matter."],
    contact: ["Contact Us", "Questions, feedback or corrections? Our editorial team wants to hear from you.", ""],
    advertise: ["Advertise With Us", "Put your brand alongside high-engagement sports coverage.", ""],
    careers: ["Careers", "Join the team shaping the future of sports media.", ""],
    partner: ["Partner Login", "Approved sports news partners can manage and submit their own stories.", ""]
  };
  const [title, intro, extra] = content[type] || content.about;
  const careerCards = type === "careers" ? `
    <div class="career-card"><h3>Sports Reporter</h3><span>Editorial • Full time</span></div>
    <div class="career-card"><h3>Video Producer</h3><span>Creative • Full time</span></div>
    <div class="career-card"><h3>Audience Editor</h3><span>Digital • Hybrid</span></div>` : "";
  const form = type === "contact" || type === "advertise" || type === "partner"
    ? `<form data-support-form style="margin-top:18px">
        ${type === "partner" ? "" : '<div class="field"><label>Name</label><input name="name" required /></div>'}
        <div class="field"><label>Email</label><input name="email" type="email" required /></div>
        ${type === "partner" ? '<div class="field"><label>Password</label><input name="password" type="password" required /></div>' : '<div class="field"><label>Message</label><textarea name="message" required></textarea></div>'}
        <button class="primary-button" type="submit">${type === "partner" ? "Log In" : "Send"}</button>
      </form>` : "";
  return `
    <div class="support-view">
      ${topbar(title)}
      <main>
        <div class="support-hero"><h1>${title}</h1></div>
        <div class="support-body"><p>${intro}</p>${extra ? `<p>${extra}</p>` : ""}${careerCards}${form}</div>
      </main>
      ${bottomNav(type === "partner" ? "account" : "home")}
    </div>`;
}

function render() {
  const route = getHashRoute();
  if (route === "/" || route === "") app.innerHTML = renderHome();
  else if (route.startsWith("/category/")) app.innerHTML = renderCategory(decodeURIComponent(route.split("/")[2]));
  else if (route.startsWith("/article/")) app.innerHTML = renderArticle(route.split("/")[2]);
  else if (route === "/search") app.innerHTML = renderSearch();
  else if (route === "/saved") app.innerHTML = renderSaved();
  else if (route === "/account") app.innerHTML = renderAccount();
  else if (route.startsWith("/support/")) app.innerHTML = renderSupport(route.split("/")[2]);
  else app.innerHTML = renderHome();

  bindEvents();
  if (route === "/search") setTimeout(() => document.getElementById("search-input")?.focus(), 50);
}

function bindEvents() {
  document.querySelectorAll("[data-hero-next]").forEach(button => {
    button.addEventListener("click", () => {
      state.heroIndex = (state.heroIndex + 1) % 3;
      render();
    });
  });

  document.querySelectorAll("[data-hero-prev]").forEach(button => {
    button.addEventListener("click", () => {
      state.heroIndex = (state.heroIndex + 2) % 3;
      render();
    });
  });

  document.querySelectorAll("[data-hero-dot]").forEach(button => {
    button.addEventListener("click", () => {
      state.heroIndex = Number(button.dataset.heroDot);
      render();
    });
  });

  document.querySelectorAll("[data-ad-inquiry]").forEach(button => {
    button.addEventListener("click", () => navigate("/support/advertise"));
  });

  document.querySelectorAll("[data-nav]").forEach(button => {
    button.addEventListener("click", () => {
      const route = button.dataset.nav;
      navigate(route === "home" ? "/" : `/${route}`);
    });
  });

  document.querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      state.menuOpen = false;
      navigate(`/category/${encodeURIComponent(button.dataset.category)}`);
    });
  });

  document.querySelectorAll("[data-support]").forEach(button => {
    button.addEventListener("click", () => {
      state.menuOpen = false;
      navigate(`/support/${button.dataset.support}`);
    });
  });

  document.querySelectorAll("[data-action]").forEach(button => {
    button.addEventListener("click", event => {
      if (button.dataset.action === "menu") state.menuOpen = true;
      if (button.dataset.action === "close-menu") state.menuOpen = false;
      if (button.dataset.action === "search") navigate("/search");
      if (button.dataset.action === "back") history.length > 1 ? history.back() : navigate("/");
      if (button.dataset.action === "forgot") showToast("Password reset link would be sent");
      if (["menu", "close-menu"].includes(button.dataset.action)) render();
    });
  });

  document.querySelectorAll("[data-save]").forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      saveArticle(button.dataset.save);
    });
  });

  document.querySelectorAll("[data-share]").forEach(button => {
    button.addEventListener("click", async () => {
      const data = { title: document.title, url: location.href };
      if (navigator.share) await navigator.share(data).catch(() => {});
      else {
        await navigator.clipboard?.writeText(location.href).catch(() => {});
        showToast("Article link copied");
      }
    });
  });

  document.querySelectorAll("[data-search-term]").forEach(button => {
    button.addEventListener("click", () => {
      const input = document.getElementById("search-input");
      input.value = button.dataset.searchTerm;
      input.dispatchEvent(new Event("input"));
    });
  });

  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const term = searchInput.value.trim().toLowerCase();
      const matches = articles.filter(article =>
        [article.title, article.summary, article.category, article.kicker].join(" ").toLowerCase().includes(term)
      );
      const results = document.getElementById("search-results");
      results.innerHTML = term && !matches.length
        ? `<div class="empty-state"><div><h2>No results found</h2><p>Try another team, sport or headline.</p></div></div>`
        : matches.map((article, index) => `
          <a class="latest-card ${index === 0 ? "featured" : ""}" href="#/article/${article.id}" style="margin:0 16px">
            <div class="story-copy"><div><div class="kicker-row">${article.kicker}</div><h3>${article.title}</h3></div>${articleMeta(article, true)}</div>
            <div class="story-image"><img src="${article.image}" alt="${article.alt}" /></div>
          </a>`).join("");
    });
  }

  document.querySelectorAll("[data-auth-tab]").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-auth-tab]").forEach(tab => tab.classList.toggle("active", tab === button));
      const form = document.querySelector("[data-auth-form]");
      form.querySelector("button").textContent = button.dataset.authTab === "login" ? "Log In" : "Create Account";
    });
  });

  document.querySelectorAll("[data-auth-form], [data-support-form], [data-comment-form]").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (form.hasAttribute("data-comment-form")) {
        const input = form.elements.comment;
        if (!input.value.trim()) return;
        showToast("Comment posted");
        input.value = "";
      } else {
        showToast(form.hasAttribute("data-support-form") ? "Request submitted" : "Prototype login complete");
      }
    });
  });
}

window.addEventListener("hashchange", () => {
  state.menuOpen = false;
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
});

render();
