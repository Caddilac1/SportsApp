const icons = {
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></svg>',
  football: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><path d="m12 7 4 3-2 5H10l-2-5 4-3z"/><path d="m8 10-4-1M16 10l4-1M14 15l3 3M10 15l-3 3"/></svg>',
  sports: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><path d="m8 15 2-6 4 6 2-4"/></svg>',
  latest: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M6 3h12v18l-6-4-6 4V3z"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="18" cy="5" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="18" cy="19" r="2"/><path d="m8 11 8-5M8 13l8 5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m9 5 7 7-7 7"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m15 5-7 7 7 7"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>'
};

const articles = [
  {
    id: "black-stars-squad",
    category: "Ghana Football",
    contentType: "News",
    title: "Black Stars camp prepares for a defining AFCON campaign",
    summary: "Technical staff have begun shaping a balanced squad around experience and emerging local talent.",
    image: "assets/images/ghana-sports/ghana-premier-league.jpg",
    alt: "Football action in a stadium",
    author: "Kwame Mensah",
    initials: "KM",
    date: "30 Dec 2026",
    time: "18 min ago",
    readTime: "4 min read",
    featured: true,
    content: [
      ["p", "The Black Stars' technical team has entered a decisive preparation period as it identifies players capable of bringing composure and competition to every position."],
      ["h2", "Experience meets a new generation"],
      ["p", "Several senior professionals are expected to provide leadership, while domestic and diaspora-based players will offer different qualities in the squad. The challenge for the coaches is to build a unit that can adapt to the demands of African competition."],
      ["p", "Training priorities are understood to include defensive organisation, faster transitions and greater precision in the final third. Those details will matter when Ghana meets opponents that combine physical intensity with tactical discipline."]
    ]
  },
  {
    id: "ghana-premier-league-title",
    category: "Ghana Premier League",
    contentType: "Match Report",
    title: "Title race tightens after dramatic Accra derby",
    summary: "A late equaliser has kept the championship contest open with only weeks remaining.",
    image: "assets/images/stadiums/football-stadium.jpg",
    alt: "Football stadium under match lights",
    author: "Ama Boateng",
    initials: "AB",
    date: "30 Dec 2026",
    time: "42 min ago",
    readTime: "3 min read",
    content: [
      ["p", "The Ghana Premier League title race entered a new phase after an Accra derby ended with a dramatic late goal and a result that changed the shape of the table."],
      ["h2", "Derby pressure"],
      ["p", "Both sides began cautiously, aware that a single mistake could decide the result. The tempo increased after the interval, and the hosts eventually found the breakthrough before the visitors recovered through determined late pressure."],
      ["p", "Coaches praised the commitment of their players while acknowledging that control of remaining fixtures will be decisive."]
    ]
  },
  {
    id: "ghana-player-abroad",
    category: "Ghanaian Players",
    contentType: "Transfer",
    title: "Ghanaian forward linked with a January move abroad",
    summary: "European clubs are monitoring a striker who has delivered consistently in league and cup competition.",
    image: "assets/images/football/champions-league-action.jpg",
    alt: "Football forward controlling the ball",
    author: "Daniel Ofori",
    initials: "DO",
    date: "30 Dec 2026",
    time: "1 hr ago",
    readTime: "3 min read",
    content: [
      ["p", "A January move is being discussed for a Ghanaian forward whose pace and work rate have attracted attention from European recruitment teams."],
      ["h2", "A record built on consistency"],
      ["p", "Scouts have highlighted the player's movement, pressing and ability to create chances as well as finish them. No formal agreement has been announced, and the player's representatives are continuing discussions."],
      ["p", "Interest in young Ghanaian talent remains strong as European clubs search for adaptable attacking options."]
    ]
  },
  {
    id: "black-queens",
    category: "Ghana Football",
    contentType: "News",
    title: "Black Queens focus on tempo ahead of continental qualifiers",
    summary: "The squad is working on possession, counter-pressing and set-piece routines.",
    image: "assets/images/ghana-sports/ghana-premier-league.jpg",
    alt: "Women's football match action",
    author: "Selina Adu",
    initials: "SA",
    date: "29 Dec 2026",
    time: "3 hrs ago",
    readTime: "4 min read",
    content: [
      ["p", "The Black Queens are refining their playing approach ahead of an important qualifying window, with coaches placing greater emphasis on tempo and quick ball recovery."],
      ["h2", "Building a flexible system"],
      ["p", "Training sessions have featured compact defensive shapes and rapid attacking transitions. The technical team wants the squad to remain organised without sacrificing creativity in the final third."]
    ]
  },
  {
    id: "champions-league-analysis",
    category: "International Football",
    contentType: "Analysis",
    title: "Champions League quarter-finals: five tactical themes to watch",
    summary: "Width, counter-pressing and midfield control could decide this season's business end.",
    image: "assets/images/football/champions-league-action.jpg",
    alt: "Players competing during an international match",
    author: "Marcus Reid",
    initials: "MR",
    date: "29 Dec 2026",
    time: "4 hrs ago",
    readTime: "5 min read",
    content: [
      ["p", "The Champions League quarter-finals will test every team's ability to control space and survive periods without possession."],
      ["h2", "The midfield battle"],
      ["p", "The strongest sides are using midfield rotations to create advantages across the width of the pitch. Defensive midfielders will be expected to recognise danger early while also supporting the first phase of attack."],
      ["p", "Set-pieces should also prove decisive in matches where the gap between the teams is narrow."]
    ]
  },
  {
    id: "basketball-playoffs",
    category: "Basketball",
    contentType: "Match Report",
    title: "Home court energy lifts Accra basketball side to another win",
    summary: "A composed fourth quarter completed a hard-earned basketball victory.",
    image: "assets/images/basketball/basketball-match.jpg",
    alt: "Basketball player jumping toward the hoop",
    author: "Jordan Blake",
    initials: "JB",
    date: "29 Dec 2026",
    time: "5 hrs ago",
    readTime: "3 min read",
    content: [
      ["p", "The home side showed patience in the final quarter, turning strong defence into a controlled offensive finish."],
      ["h2", "Defence changed the game"],
      ["p", "A shift to more aggressive perimeter defence forced several turnovers and gave the team a run of fast-break points."]
    ]
  },
  {
    id: "boxing-interview",
    category: "Boxing",
    contentType: "Interview",
    title: "Rising Ghanaian boxer: 'I am ready for the biggest stage'",
    summary: "The unbeaten prospect discusses preparation, discipline and her next title opportunity.",
    image: "assets/images/boxing/boxing-event.jpg",
    alt: "Professional boxer training in a boxing ring",
    author: "Elena Ward",
    initials: "EW",
    date: "28 Dec 2026",
    time: "Yesterday",
    readTime: "6 min read",
    content: [
      ["p", "For Ghana's rising boxing prospect, preparation has become more than a routine. It is the foundation for an opportunity that could change the trajectory of her career."],
      ["h2", "Building quietly"],
      ["p", "The boxer says the best work happens away from cameras, during early conditioning sessions and technical rounds that demand complete focus."]
    ]
  },
  {
    id: "athletics-record",
    category: "Athletics",
    contentType: "News",
    title: "National relay team signals progress after strong relay leg",
    summary: "Clean baton exchanges and improved block work gave Ghanaian athletes an encouraging result.",
    image: "assets/images/athletics/athletics-competition.jpg",
    alt: "Sprinter racing on an athletics track",
    author: "Amara Lewis",
    initials: "AL",
    date: "28 Dec 2026",
    time: "Yesterday",
    readTime: "3 min read",
    content: [
      ["p", "Ghana's relay programme produced an encouraging performance after an error-free changeover and a composed anchor leg."],
      ["h2", "The details behind the result"],
      ["p", "Coaches have emphasised consistent relay practice, faster acceleration and trust between team members."]
    ]
  },
  {
    id: "tennis-open",
    category: "Tennis",
    contentType: "News",
    title: "Ghanaian tennis player earns a place in the main draw",
    summary: "Two disciplined qualifying wins mark another step in the player's international season.",
    image: "assets/images/tennis/tennis-match.jpg",
    alt: "Tennis player hitting a forehand",
    author: "Sofia Grant",
    initials: "SG",
    date: "27 Dec 2026",
    time: "2 days ago",
    readTime: "3 min read",
    content: [
      ["p", "A composed qualifying performance has secured the Ghanaian player a place in the main draw of an international tournament."],
      ["h2", "A composed breakthrough"],
      ["p", "The two victories were built on strong serving patterns and patience during longer baseline exchanges."]
    ]
  },
  {
    id: "motorsport-season",
    category: "Motorsport",
    contentType: "Preview",
    title: "New season preview: margins will decide the championship",
    summary: "Engineering reliability and strategic decisions could be as important as raw speed.",
    image: "assets/images/motorsport/grand-prix.jpg",
    alt: "Formula racing car on a circuit",
    author: "Theo Miles",
    initials: "TM",
    date: "27 Dec 2026",
    time: "2 days ago",
    readTime: "5 min read",
    content: [
      ["p", "The season ahead may be decided by small margins, with tyre management and pit strategy likely to matter across long race weekends."],
      ["h2", "No room for mistakes"],
      ["p", "Teams have prepared for a demanding calendar in which reliability can become a championship advantage."]
    ]
  },
  {
    id: "africa-cup-opinion",
    category: "African Football",
    contentType: "Opinion",
    title: "Africa's club football needs stronger support for player development",
    summary: "Investment in coaches and facilities is essential to turn promising talent into lasting success.",
    image: "assets/images/stadiums/football-stadium.jpg",
    alt: "Football stadium filled for a major match",
    author: "Nana Sarpong",
    initials: "NS",
    date: "26 Dec 2026",
    time: "3 days ago",
    readTime: "7 min read",
    content: [
      ["p", "African football has abundant talent, but success at club and international level depends on more than individual ability."],
      ["h2", "Developing systems"],
      ["p", "Well-funded academies, qualified coaches and clear pathways between youth and senior football can create sustainable progress."]
    ]
  },
  {
    id: "ghana-clubs-youth",
    category: "Ghana Premier League",
    contentType: "Feature",
    title: "Academies reshape the next generation of Ghanaian football",
    summary: "Local clubs are investing in youth structures to produce players for domestic and international football.",
    image: "assets/images/ghana-sports/ghana-premier-league.jpg",
    alt: "Young football players competing on a field",
    author: "Ama Boateng",
    initials: "AB",
    date: "25 Dec 2026",
    time: "4 days ago",
    readTime: "6 min read",
    content: [
      ["p", "A new generation of Ghanaian footballers is emerging through academy programmes that place more emphasis on technical development and education."],
      ["h2", "A complete pathway"],
      ["p", "The strongest programmes combine coaching, nutrition and academic support to give young players a realistic route to professional football."]
    ]
  }
];

const state = {
  heroIndex: 0,
  menuOpen: false,
  category: "Top Stories",
  latestFilter: "All",
  sportsFilter: "All",
  saved: new Set(JSON.parse(localStorage.getItem("pulse-saved") || "[]")),
  notifications: localStorage.getItem("pulse-notifications") !== "off"
};

const app = document.getElementById("app");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
}

function route() {
  return location.hash.replace(/^#/, "") || "/";
}

function navigate(path) {
  location.hash = path;
  window.scrollTo({ top: 0, behavior: "instant" });
}

function statusBar() {
  return `
    <div class="status-bar" aria-hidden="true">
      <span>9:41</span>
      <div class="status-icons">
        <span class="signal-bars"><i></i><i></i><i></i></span>
        <span>Wi-Fi</span>
        <span>100%</span>
      </div>
    </div>`;
}

function topbar(title = "", withBack = false) {
  return `
    <header class="${withBack ? "page-header" : "topbar"}">
      ${withBack
        ? `<button class="icon-button" data-action="back" aria-label="Go back">${icons.back}</button>`
        : `<button class="icon-button" data-action="menu" aria-label="Open menu">${icons.menu}</button>`}
      ${title
        ? `<h1>${escapeHtml(title)}</h1>`
        : `<a class="brand" href="#/" aria-label="Pulse Sports home"><span class="brand-mark">P</span>Pulse Sports</a>`}
      <div class="header-actions">
        ${title ? "" : `<button class="icon-button" data-action="notifications" aria-label="Notifications">${icons.bell}</button>`}
        <button class="icon-button" data-action="search" aria-label="Search">${icons.search}</button>
      </div>
    </header>`;
}

function menuDrawer() {
  return `
    <div class="menu-drawer ${state.menuOpen ? "open" : ""}" data-action="close-menu" role="dialog" aria-modal="true">
      <aside class="drawer-panel" data-stop>
        <div class="drawer-head">
          <span class="brand"><span class="brand-mark">P</span>Pulse Sports</span>
          <button class="icon-button" data-action="close-menu" aria-label="Close menu">${icons.close}</button>
        </div>
        ${["Top Stories", "Ghana Football", "Ghana Premier League", "International Football", "African Football", "Basketball", "Boxing", "Athletics", "Tennis", "Motorsport"].map(category =>
          `<button class="drawer-link" data-category="${escapeHtml(category)}"><span>${escapeHtml(category)}</span>${icons.arrow}</button>`).join("")}
        <button class="drawer-link" data-support="about"><span>About Pulse</span>${icons.arrow}</button>
        <button class="drawer-link" data-support="advertise"><span>Advertise With Us</span>${icons.arrow}</button>
        <button class="drawer-link" data-support="careers"><span>Careers</span>${icons.arrow}</button>
        <button class="drawer-link" data-route="/admin"><span>Editorial Admin Demo</span>${icons.arrow}</button>
        <button class="drawer-link" data-route="/partner"><span>Partner Portal Demo</span>${icons.arrow}</button>
      </aside>
    </div>`;
}

function bottomNav(active) {
  const items = [
    ["home", "Home", icons.home],
    ["football", "Football", icons.football],
    ["sports", "Sports", icons.sports],
    ["latest", "Latest", icons.latest],
    ["profile", "Profile", icons.user]
  ];
  return `
    <nav class="bottom-nav" aria-label="Primary navigation">
      ${items.map(([id, label, icon]) =>
        `<button class="nav-item ${active === id ? "active" : ""}" data-nav="${id}" aria-label="${label}">
          ${icon}<span>${label}</span>
        </button>`).join("")}
    </nav>`;
}

function meta(article, dark = true) {
  return `<div class="article-meta ${dark ? "dark" : ""}">
    <span>${escapeHtml(article.time)}</span><span>•</span><span>${escapeHtml(article.readTime)}</span>
  </div>`;
}

function articleCard(article, index = 0) {
  return `
    <a class="latest-card ${index === 0 ? "featured" : ""}" href="#/article/${article.id}">
      <div class="latest-copy">
        <div>
          <span class="news-label">${escapeHtml(article.category)}</span>
          <h3>${escapeHtml(article.title)}</h3>
          ${article.summary ? `<p class="latest-summary">${escapeHtml(article.summary)}</p>` : ""}
        </div>
        ${meta(article)}
      </div>
      <div class="latest-image"><img src="${article.image}" alt="${article.alt}" /></div>
    </a>`;
}

function adPlacement(label = "Advertisement") {
  return `<aside class="ad-placement" data-ad-inquiry>
    <div><span>${label}</span><strong>Sponsored placement</strong><small>Mobile banner • Tap to advertise</small></div>
  </aside>`;
}

function renderHome() {
  const leadStories = [articles[0], articles[2], articles[4]];
  const lead = leadStories[state.heroIndex % leadStories.length];
  const topStories = articles.slice(1, 4);
  const latest = articles.slice(4, 10);
  return `
    <div class="phone-shell">
      ${statusBar()}
      ${topbar()}
      ${menuDrawer()}
      <main class="main-content">
        <div class="breaking-strip">
          <span class="breaking-label">Breaking</span>
          <p class="breaking-copy">Black Stars preparation is under way ahead of a decisive campaign</p>
        </div>
        <a class="hero-story" href="#/article/${lead.id}">
          <img src="${lead.image}" alt="${lead.alt}" />
          <div class="hero-dots">
            ${leadStories.map((item, index) => `<button class="${index === state.heroIndex ? "active" : ""}" data-hero-dot="${index}" aria-label="Show ${escapeHtml(item.title)}"></button>`).join("")}
          </div>
          <div class="hero-copy">
            <span class="news-label">${escapeHtml(lead.category)} • ${escapeHtml(lead.contentType)}</span>
            <h1>${escapeHtml(lead.title)}</h1>
            <p>${escapeHtml(lead.summary)}</p>
            ${meta({ ...lead, time: lead.time, readTime: lead.readTime }, false)}
          </div>
        </a>
        <section class="section">
          <div class="section-heading"><h2>Top Stories</h2><button data-nav-link="/latest">View all</button></div>
          <div class="top-grid">
            ${topStories.map((article, index) => `
              <a class="top-grid-card" href="#/article/${article.id}">
                <img src="${article.image}" alt="${article.alt}" />
                <div class="top-grid-copy">
                  <span class="news-label">${escapeHtml(article.category)}</span>
                  <h3>${escapeHtml(article.title)}</h3>
                  ${meta(article)}
                </div>
              </a>`).join("")}
          </div>
        </section>
        ${adPlacement("Sponsored")}
        <section class="section">
          <div class="section-heading"><h2>Editorial Sections</h2></div>
          <div class="topic-row">
            ${["Breaking News", "Transfer Reports", "Match Reports", "Interviews", "African Football", "Women's Sport"].map(topic =>
              `<button class="topic-card" data-topic="${escapeHtml(topic)}">${escapeHtml(topic)}</button>`).join("")}
          </div>
        </section>
        <section class="section">
          <div class="section-heading"><h2>Analysis & Opinion</h2><button data-nav-link="/analysis">View all</button></div>
          <div class="latest-list">
            ${articles.filter(article => ["Analysis", "Opinion", "Feature"].includes(article.contentType)).map((article, index) => articleCard(article, index)).join("")}
          </div>
        </section>
        <section class="section">
          <div class="section-heading"><h2>Latest News</h2><button data-nav-link="/latest">View all</button></div>
          <div class="latest-list">${latest.map((article, index) => articleCard(article, index)).join("")}</div>
        </section>
      </main>
      ${bottomNav("home")}
    </div>`;
}

function renderFootball() {
  const filters = ["All", "Ghana Premier League", "Black Stars", "Black Queens", "Champions League", "African Football"];
  const selected = state.category === "Top Stories" ? "All" : state.category;
  const filtered = selected === "All"
    ? articles.filter(article => ["Ghana Football", "Ghana Premier League", "Ghanaian Players", "International Football", "African Football"].includes(article.category))
    : articles.filter(article => article.category.includes(selected) || article.title.includes(selected) || article.summary.includes(selected));
  const visible = filtered.length ? filtered : articles.filter(article => article.category.includes("Ghana") || article.category === "International Football").slice(0, 5);
  return `
    <div class="football-view">
      ${statusBar()}
      ${topbar("Football")}
      ${menuDrawer()}
      <main class="main-content">
        <div class="filter-row">
          ${filters.map(filter => `<button class="filter-chip ${selected === filter ? "active" : ""}" data-category="${escapeHtml(filter)}">${escapeHtml(filter)}</button>`).join("")}
        </div>
        ${adPlacement("Football partner")}
        <section class="section">
          <div class="section-heading"><h2>Football News</h2></div>
          <div class="latest-list">${visible.map((article, index) => articleCard(article, index)).join("")}</div>
        </section>
      </main>
      ${bottomNav("football")}
    </div>`;
}

function renderLatest() {
  const filters = ["All", "Ghana", "Football", "Basketball", "Boxing", "Athletics", "Tennis", "Motorsport"];
  const selected = state.latestFilter;
  const filtered = selected === "All"
    ? articles
    : articles.filter(article => `${article.category} ${article.title} ${article.summary}`.toLowerCase().includes(selected.toLowerCase()));
  return `
    <div class="latest-view">
      ${statusBar()}
      ${topbar("Latest")}
      ${menuDrawer()}
      <main class="main-content">
        <div class="filter-row">
          ${filters.map(filter => `<button class="filter-chip ${selected === filter ? "active" : ""}" data-latest-filter="${escapeHtml(filter)}">${escapeHtml(filter)}</button>`).join("")}
        </div>
        <section class="section" style="padding-top:18px">
          <div class="latest-list">${filtered.map((article, index) => articleCard(article, index)).join("")}</div>
        </section>
      </main>
      ${bottomNav("latest")}
    </div>`;
}

function renderSports() {
  const filters = ["All", "Basketball", "Boxing", "Athletics", "Tennis", "Motorsport"];
  const selected = state.sportsFilter;
  const sportsArticles = articles.filter(article =>
    ["Basketball", "Boxing", "Athletics", "Tennis", "Motorsport"].includes(article.category)
  );
  const filtered = selected === "All"
    ? sportsArticles
    : sportsArticles.filter(article => article.category === selected);
  return `
    <div class="latest-view">
      ${statusBar()}
      ${topbar("Other Sports")}
      ${menuDrawer()}
      <main class="main-content">
        <div class="filter-row">
          ${filters.map(filter => `<button class="filter-chip ${selected === filter ? "active" : ""}" data-sports-filter="${escapeHtml(filter)}">${escapeHtml(filter)}</button>`).join("")}
        </div>
        ${adPlacement("Sports partner")}
        <section class="section" style="padding-top:18px">
          <div class="latest-list">${filtered.map((article, index) => articleCard(article, index)).join("")}</div>
        </section>
      </main>
      ${bottomNav("sports")}
    </div>`;
}

function renderAnalysis() {
  const analysisArticles = articles.filter(article =>
    ["Analysis", "Opinion", "Feature", "Interview"].includes(article.contentType)
  );
  return `
    <div class="latest-view">
      ${statusBar()}
      ${topbar("Analysis & Opinion", true)}
      ${menuDrawer()}
      <main class="main-content">
        <div class="filter-row">
          ${["All", "Analysis", "Opinion", "Interviews", "Features"].map(filter =>
            `<button class="filter-chip ${filter === "All" ? "active" : ""}" data-analysis-filter="${escapeHtml(filter)}">${escapeHtml(filter)}</button>`).join("")}
        </div>
        <section class="section" style="padding-top:18px">
          <div class="latest-list">${analysisArticles.map((article, index) => articleCard(article, index)).join("")}</div>
        </section>
      </main>
    </div>`;
}

function renderArticle(id) {
  const article = articles.find(item => item.id === id) || articles[0];
  const related = articles.filter(item => item.id !== article.id).slice(0, 4);
  return `
    <div class="article-view">
      ${statusBar()}
      ${topbar(article.category, true)}
      ${menuDrawer()}
      <main>
        <div class="article-hero">
          <img src="${article.image}" alt="${article.alt}" />
          <div class="article-hero-copy">
            <span class="news-label">${escapeHtml(article.category)} • ${escapeHtml(article.contentType)}</span>
            <h1>${escapeHtml(article.title)}</h1>
          </div>
        </div>
        <article class="article-body">
          <p class="article-intro">${escapeHtml(article.summary)}</p>
          <div class="author-row">
            <div class="avatar">${article.initials}</div>
            <div><strong>${escapeHtml(article.author)}</strong><span>${escapeHtml(article.date)} • ${escapeHtml(article.readTime)}</span></div>
            <div class="article-actions">
              <button class="icon-button" data-share aria-label="Share article">${icons.share}</button>
              <button class="icon-button" data-save="${article.id}" aria-label="${state.saved.has(article.id) ? "Remove bookmark" : "Bookmark article"}">${icons.bookmark}</button>
            </div>
          </div>
          <div class="article-content">
            ${article.content.map(([type, text]) => type === "h2" ? `<h2>${escapeHtml(text)}</h2>` : `<p>${escapeHtml(text)}</p>`).join("")}
          </div>
        </article>
        ${adPlacement("In-article advertisement")}
        <section class="comments">
          <h2>Comments <span style="color:var(--muted);font-size:10px">3</span></h2>
          <form class="comment-form" data-comment-form>
            <input name="comment" aria-label="Write a comment" placeholder="Join the conversation" required />
            <button aria-label="Post comment">${icons.send}</button>
          </form>
          <div class="comment"><div class="avatar">JL</div><div><strong>Jamie Lee</strong><time>12 min ago</time><p>The squad depth could make the biggest difference in the next campaign.</p></div></div>
          <div class="comment"><div class="avatar">AK</div><div><strong>Alex Kim</strong><time>28 min ago</time><p>Good to see the focus on local and diaspora talent.</p></div></div>
        </section>
        <section class="related-section">
          <h2>Related Stories</h2>
          <div class="related-grid">
            ${related.map(item => `
              <a class="related-card" href="#/article/${item.id}">
                <div class="related-image"><img src="${item.image}" alt="${item.alt}" /></div>
                <div><span class="news-label">${escapeHtml(item.category)}</span><h3>${escapeHtml(item.title)}</h3></div>
              </a>`).join("")}
          </div>
        </section>
      </main>
    </div>`;
}

function renderSearch() {
  return `
    <div class="search-view">
      ${statusBar()}
      ${topbar("Search", true)}
      ${menuDrawer()}
      <main class="main-content">
        <div class="search-box">${icons.search}<input id="search-input" type="search" placeholder="Search sports news and articles" aria-label="Search" /></div>
        <div class="filter-row">
          ${["Ghana Football", "Transfer News", "Analysis", "Basketball", "Tennis"].map(term =>
            `<button class="filter-chip" data-search-term="${escapeHtml(term)}">${escapeHtml(term)}</button>`).join("")}
        </div>
        <div id="search-results" class="section" style="padding-top:12px">
          ${articles.slice(0, 6).map((article, index) => articleCard(article, index)).join("")}
        </div>
      </main>
      ${bottomNav("home")}
    </div>`;
}

function renderSaved() {
  const saved = articles.filter(article => state.saved.has(article.id));
  return `
    <div class="saved-view">
      ${statusBar()}
      ${topbar("Saved")}
      ${menuDrawer()}
      <main class="main-content">
        ${saved.length
          ? `<section class="section"><div class="latest-list">${saved.map((article, index) => articleCard(article, index)).join("")}</div></section>`
          : `<div class="empty-state"><div><div style="font-size:32px">♧</div><h2>No saved stories</h2><p>Bookmark articles to read them again later. They will remain saved on this device.</p></div></div>`}
      </main>
      ${bottomNav("saved")}
    </div>`;
}

function renderProfile() {
  return `
    <div class="profile-view">
      ${statusBar()}
      ${topbar("Profile")}
      ${menuDrawer()}
      <main class="main-content">
        <div class="profile-hero">
          <div class="profile-avatar">JS</div>
          <h1>Jordan Smith</h1>
          <p>jordan@example.com • Reader account demo</p>
        </div>
        <div class="profile-menu">
          <button class="profile-row" data-support="profile"><span>Personal information</span><span>›</span></button>
          <button class="profile-row" data-nav-link="/saved"><span>Saved articles</span><span>${state.saved.size}</span></button>
          <button class="profile-row" data-action="notification-toggle"><span>News notifications</span><span>${state.notifications ? "On" : "Off"}</span></button>
          <button class="profile-row" data-support="login"><span>Login / Register demo</span><span>›</span></button>
          <button class="profile-row" data-route="/admin"><span>Editorial admin demo</span><span>›</span></button>
          <button class="profile-row" data-route="/partner"><span>Partner portal demo</span><span>›</span></button>
        </div>
      </main>
      ${bottomNav("profile")}
    </div>`;
}

function renderSupport(type) {
  const content = {
    about: ["About Pulse Sports", "Pulse Sports is a premium digital sports news publication covering Ghanaian sport, African football and international competition.", ""],
    advertise: ["Advertise With Us", "Create meaningful exposure beside credible sports journalism.", ""],
    careers: ["Careers", "Help us build a high-quality, modern sports newsroom.", ""],
    login: ["Reader Login", "Demonstration access only. No real account is created.", ""],
    profile: ["Account Settings", "Manage the profile and preferences used in this prototype.", ""],
    contact: ["Contact Us", "Send editorial feedback or a news tip to the Pulse Sports team.", ""]
  };
  const [title, intro, extra] = content[type] || content.about;
  const careers = type === "careers" ? `
    <div class="career-card"><h3>Sports Reporter</h3><span>Editorial • Accra • Full time</span></div>
    <div class="career-card"><h3>Audience Editor</h3><span>Digital • Accra • Full time</span></div>
    <div class="career-card"><h3>Video Journalist</h3><span>Editorial • Hybrid</span></div>` : "";
  const form = ["advertise", "contact", "login", "profile"].includes(type) ? `
    <form data-support-form>
      ${type === "login" ? "" : '<div class="field"><label>Name</label><input name="name" required /></div>'}
      <div class="field"><label>Email</label><input name="email" type="email" required /></div>
      ${type === "login" ? '<div class="field"><label>Password</label><input name="password" type="password" required /></div>' : '<div class="field"><label>Message</label><textarea name="message" required></textarea></div>'}
      <button class="primary-button" type="submit">${type === "login" ? "Login demo" : "Submit"}</button>
    </form>` : "";
  return `
    <div class="support-view">
      ${statusBar()}
      ${topbar(title, true)}
      ${menuDrawer()}
      <main class="main-content">
        <div class="support-hero"><h1>${title}</h1></div>
        <div class="support-body"><p>${intro}</p>${extra ? `<p>${extra}</p>` : ""}${careers}${form}</div>
      </main>
      ${bottomNav("profile")}
    </div>`;
}

function renderAdmin() {
  return `
    <div class="admin-view">
      ${statusBar()}
      ${topbar("Editorial Admin", true)}
      ${menuDrawer()}
      <main class="main-content">
        <div class="admin-body">
          <div class="admin-tabs">
            <button class="active" data-admin-tab="overview">Overview</button>
            <button data-admin-tab="articles">Articles</button>
          </div>
          <div id="admin-content">
            <div class="stats-grid">
              <div class="stat-card"><span>Published</span><strong>128</strong></div>
              <div class="stat-card"><span>Drafts</span><strong>14</strong></div>
              <div class="stat-card"><span>In review</span><strong>7</strong></div>
              <div class="stat-card"><span>Article views</span><strong>48K</strong></div>
            </div>
            <div class="admin-list">
              <article class="admin-item"><h3>Black Stars camp prepares for a defining AFCON campaign</h3><span class="status-pill published">Published</span></article>
              <article class="admin-item"><h3>Ghana Premier League title race tightens</h3><span class="status-pill review">In review</span></article>
              <article class="admin-item"><h3>Player development feature for the weekend edition</h3><span class="status-pill">Draft</span></article>
            </div>
          </div>
          <button class="primary-button" data-admin-action style="margin-top:14px">Create new article</button>
        </div>
      </main>
    </div>`;
}

function renderPartner() {
  return `
    <div class="partner-view">
      ${statusBar()}
      ${topbar("Partner Portal", true)}
      ${menuDrawer()}
      <main class="main-content">
        <div class="partner-body">
          <p style="color:var(--muted);font-size:11px">Sample partner account: Kumasi Sports Network</p>
          <button class="primary-button" data-partner-create>Submit new article</button>
          <div class="partner-list" style="margin-top:14px">
            <article class="partner-item"><h3>Local clubs update youth recruitment plans</h3><span class="status-pill review">Submitted for review</span></article>
            <article class="partner-item"><h3>Regional athletics meeting results</h3><span class="status-pill published">Published</span></article>
            <article class="partner-item"><h3>Interview with division one coach</h3><span class="status-pill">Draft</span></article>
          </div>
        </div>
      </main>
    </div>`;
}

function render() {
  const currentRoute = route();
  if (currentRoute === "/" || currentRoute === "") app.innerHTML = renderHome();
  else if (currentRoute === "/football") app.innerHTML = renderFootball();
  else if (currentRoute === "/sports") app.innerHTML = renderSports();
  else if (currentRoute === "/analysis") app.innerHTML = renderAnalysis();
  else if (currentRoute === "/latest") app.innerHTML = renderLatest();
  else if (currentRoute === "/saved") app.innerHTML = renderSaved();
  else if (currentRoute === "/profile") app.innerHTML = renderProfile();
  else if (currentRoute === "/search") app.innerHTML = renderSearch();
  else if (currentRoute === "/admin") app.innerHTML = renderAdmin();
  else if (currentRoute === "/partner") app.innerHTML = renderPartner();
  else if (currentRoute.startsWith("/article/")) app.innerHTML = renderArticle(decodeURIComponent(currentRoute.split("/")[2]));
  else if (currentRoute.startsWith("/support/")) app.innerHTML = renderSupport(currentRoute.split("/")[2]);
  else app.innerHTML = renderHome();

  bindEvents();
  if (currentRoute === "/search") setTimeout(() => document.getElementById("search-input")?.focus(), 50);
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
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function saveArticle(id) {
  state.saved.has(id) ? state.saved.delete(id) : state.saved.add(id);
  localStorage.setItem("pulse-saved", JSON.stringify([...state.saved]));
  showToast(state.saved.has(id) ? "Article saved" : "Bookmark removed");
  render();
}

function bindEvents() {
  document.querySelectorAll("[data-nav]").forEach(button => {
    button.addEventListener("click", () => navigate(`/${button.dataset.nav === "home" ? "" : button.dataset.nav}`));
  });

  document.querySelectorAll("[data-nav-link]").forEach(button => {
    button.addEventListener("click", () => navigate(button.dataset.navLink));
  });

  document.querySelectorAll("[data-route]").forEach(button => {
    button.addEventListener("click", () => {
      state.menuOpen = false;
      navigate(button.dataset.route);
    });
  });

  document.querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
      state.category = button.dataset.category;
      state.menuOpen = false;
      navigate("/football");
    });
  });

  document.querySelectorAll("[data-latest-filter]").forEach(button => {
    button.addEventListener("click", () => {
      state.latestFilter = button.dataset.latestFilter;
      render();
    });
  });

  document.querySelectorAll("[data-sports-filter]").forEach(button => {
    button.addEventListener("click", () => {
      state.sportsFilter = button.dataset.sportsFilter;
      render();
    });
  });

  document.querySelectorAll("[data-analysis-filter]").forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.analysisFilter;
      document.querySelectorAll("[data-analysis-filter]").forEach(tab => tab.classList.toggle("active", tab === button));
      const content = document.querySelector(".latest-list");
      if (!content) return;
      const filtered = filter === "All"
        ? articles.filter(article => ["Analysis", "Opinion", "Feature", "Interview"].includes(article.contentType))
        : articles.filter(article => {
            if (filter === "Interviews") return article.contentType === "Interview";
            if (filter === "Features") return article.contentType === "Feature";
            return article.contentType === filter;
          });
      content.innerHTML = filtered.map((article, index) => articleCard(article, index)).join("");
    });
  });

  document.querySelectorAll("[data-topic]").forEach(button => {
    button.addEventListener("click", () => {
      const topic = button.dataset.topic;
      if (["Analysis", "Opinion", "Interviews", "Features"].includes(topic) || topic === "African Football") {
        navigate(topic === "African Football" ? "/football" : "/analysis");
      } else {
        state.latestFilter = topic === "Transfer Reports" ? "Ghana" : "All";
        navigate("/latest");
      }
    });
  });

  document.querySelectorAll("[data-support]").forEach(button => {
    button.addEventListener("click", () => {
      state.menuOpen = false;
      navigate(`/support/${button.dataset.support}`);
    });
  });

  document.querySelectorAll("[data-action]").forEach(button => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;
      if (action === "menu") state.menuOpen = true;
      if (action === "close-menu") state.menuOpen = false;
      if (action === "search") navigate("/search");
      if (action === "back") history.length > 1 ? history.back() : navigate("/");
      if (action === "notifications") showToast(state.notifications ? "News alerts are on" : "News alerts are off");
      if (action === "notification-toggle") {
        state.notifications = !state.notifications;
        localStorage.setItem("pulse-notifications", state.notifications ? "on" : "off");
        render();
      }
      if (["menu", "close-menu"].includes(action)) render();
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
      if (navigator.share) {
        await navigator.share(data).catch(() => {});
      } else {
        await navigator.clipboard?.writeText(location.href).catch(() => {});
        showToast("Article link copied");
      }
    });
  });

  document.querySelectorAll("[data-ad-inquiry]").forEach(element => {
    element.addEventListener("click", () => navigate("/support/advertise"));
  });

  document.querySelectorAll("[data-hero-dot]").forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      state.heroIndex = Number(button.dataset.heroDot);
      render();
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
      const searchMatches = articles.filter(article =>
        [article.title, article.summary, article.category, article.contentType, article.author]
          .join(" ").toLowerCase().includes(term)
      );
      const results = document.getElementById("search-results");
      results.innerHTML = term && !searchMatches.length
        ? `<div class="empty-state"><div><h2>No results found</h2><p>Try a sport, headline or editorial topic.</p></div></div>`
        : searchMatches.map((article, index) => articleCard(article, index)).join("");
    });
  }

  document.querySelectorAll("[data-support-form], [data-comment-form]").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (form.hasAttribute("data-comment-form")) {
        const input = form.elements.comment;
        if (!input.value.trim()) return;
        showToast("Comment submitted for review");
        input.value = "";
      } else {
        showToast("Request submitted in prototype");
        form.reset();
      }
    });
  });

  document.querySelectorAll("[data-admin-tab]").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-admin-tab]").forEach(tab => tab.classList.toggle("active", tab === button));
      const content = document.getElementById("admin-content");
      content.innerHTML = button.dataset.adminTab === "articles"
        ? `<div class="admin-list">
            <article class="admin-item"><h3>Black Stars camp prepares for a defining AFCON campaign</h3><span class="status-pill published">Published</span></article>
            <article class="admin-item"><h3>Ghana Premier League title race tightens</h3><span class="status-pill review">Pending review</span></article>
          </div>`
        : `<div class="stats-grid">
            <div class="stat-card"><span>Published</span><strong>128</strong></div>
            <div class="stat-card"><span>Drafts</span><strong>14</strong></div>
            <div class="stat-card"><span>In review</span><strong>7</strong></div>
            <div class="stat-card"><span>Article views</span><strong>48K</strong></div>
          </div>`;
    });
  });

  document.querySelectorAll("[data-admin-action]").forEach(button => {
    button.addEventListener("click", () => showToast("New article editor opened in the demo"));
  });

  document.querySelectorAll("[data-partner-create]").forEach(button => {
    button.addEventListener("click", () => showToast("New partner submission form opened"));
  });
}

window.addEventListener("hashchange", () => {
  state.menuOpen = false;
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
});

render();
