const state = {
  lang: localStorage.getItem("labLang") || "zh",
};

const app = document.querySelector("#app");
const desktopNav = document.querySelector("#desktopNav");
const mobileNav = document.querySelector("#mobileNav");
const mobilePanel = document.querySelector("#mobilePanel");
const menuToggle = document.querySelector("#menuToggle");
const langToggle = document.querySelector("#langToggle");

function getContent() {
  return window.LAB_CONTENT[state.lang];
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getRoute() {
  const raw = window.location.hash.replace(/^#\/?/, "");
  return raw ? raw.split("/") : ["home"];
}

function setLanguage(nextLang) {
  state.lang = nextLang;
  localStorage.setItem("labLang", state.lang);
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  render();
}

function makeNav(navItems) {
  const [active] = getRoute();
  return navItems
    .map(
      (item) =>
        `<a href="#/${item.id}" class="${active === item.id ? "active" : ""}">${escapeHtml(item.label)}</a>`,
    )
    .join("");
}

function updateChrome() {
  const data = getContent();
  document.title = `${data.site.name} | ${data.site.affiliation}`;
  document.querySelector("#brandName").textContent = data.site.name;
  document.querySelector("#brandSub").textContent = data.site.affiliation;
  document.querySelector("#footerName").textContent = data.site.name;
  document.querySelector("#footerText").textContent = data.site.footer;
  document.querySelector("#footerMail").textContent = data.site.email;
  document.querySelector("#footerMail").href = `mailto:${data.site.email}`;
  langToggle.textContent = state.lang === "zh" ? "EN" : "中";
  desktopNav.innerHTML = makeNav(data.nav);
  mobileNav.innerHTML = makeNav(data.nav);
}

function sectionHeader(title, summary) {
  return `
    <header class="section-head reveal">
      <p class="section-kicker">${escapeHtml(getContent().site.short)}</p>
      <h1>${escapeHtml(title)}</h1>
      ${summary ? `<p>${escapeHtml(summary)}</p>` : ""}
    </header>
  `;
}

function renderHome() {
  const data = getContent();
  const papers = data.publications.slice(0, 2);
  const news = data.news.slice(0, 3);

  return `
    <section class="hero">
      <div class="hero-media" role="img" aria-label="${escapeHtml(data.home.imageCaption)}"></div>
      <div class="hero-shade"></div>
      <div class="hero-content">
        <p class="eyebrow reveal">${escapeHtml(data.home.eyebrow)}</p>
        <h1 class="reveal">${escapeHtml(data.home.title)}</h1>
        <p class="hero-copy reveal">${escapeHtml(data.home.subtitle)}</p>
        <div class="hero-actions reveal">
          <a class="button primary" href="#/research">${escapeHtml(data.home.primaryCta)}</a>
          <a class="button secondary" href="#/contact">${escapeHtml(data.home.secondaryCta)}</a>
        </div>
      </div>
      <p class="image-caption">${escapeHtml(data.home.imageCaption)}</p>
    </section>

    <section class="stat-band">
      ${data.home.stats
        .map((stat) => `<div class="stat reveal"><strong>${escapeHtml(stat.value)}</strong><span>${escapeHtml(stat.label)}</span></div>`)
        .join("")}
    </section>

    <section class="intro-grid">
      <div class="intro-copy reveal">
        <p class="section-kicker">${escapeHtml(data.site.affiliation)}</p>
        <h2>${escapeHtml(data.home.introTitle)}</h2>
        <p>${escapeHtml(data.home.introText)}</p>
      </div>
      <div class="priority-list reveal">
        ${data.home.highlights.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
      </div>
    </section>

    <section class="split-section">
      <div class="split-block reveal">
        <div class="block-title">
          <h2>${escapeHtml(data.common.latestNews)}</h2>
          <a href="#/news">${escapeHtml(data.common.viewAll)}</a>
        </div>
        <div class="line-list">
          ${news.map((item) => newsRow(item)).join("")}
        </div>
      </div>
      <div class="split-block reveal">
        <div class="block-title">
          <h2>${escapeHtml(data.common.selectedPapers)}</h2>
          <a href="#/publications">${escapeHtml(data.common.viewAll)}</a>
        </div>
        <div class="line-list">
          ${papers.map((paper) => publicationRow(paper)).join("")}
        </div>
      </div>
    </section>
  `;
}

function renderResearch() {
  const data = getContent();
  return `
    <section class="page-shell">
      ${sectionHeader(data.nav.find((item) => item.id === "research").label, data.researchIntro)}
      <div class="research-list">
        ${data.research
          .map(
            (item, index) => `
              <article class="research-item reveal">
                <span class="number">${String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h2>${escapeHtml(item.title)}</h2>
                  <p>${escapeHtml(item.summary)}</p>
                  <ul>
                    ${item.points.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}
                  </ul>
                </div>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

function publicationRow(paper) {
  const link = paper.link
    ? `<a class="text-link" href="${escapeHtml(paper.link)}" target="_blank" rel="noreferrer">${escapeHtml(getContent().common.doi)}</a>`
    : `<span class="muted">${escapeHtml(getContent().common.editHint)}</span>`;
  return `
    <article class="paper-row reveal">
      <time>${escapeHtml(paper.year)}</time>
      <div>
        <h3>${escapeHtml(paper.title)}</h3>
        <p>${escapeHtml(paper.authors)}</p>
        <p class="venue">${escapeHtml(getContent().common.publishedIn)} ${escapeHtml(paper.venue)}</p>
        ${paper.note ? `<p class="note">${escapeHtml(paper.note)}</p>` : ""}
        ${link}
      </div>
    </article>
  `;
}

function renderPublications() {
  const data = getContent();
  const byYear = data.publications.reduce((acc, paper) => {
    acc[paper.year] = acc[paper.year] || [];
    acc[paper.year].push(paper);
    return acc;
  }, {});
  return `
    <section class="page-shell">
      ${sectionHeader(data.nav.find((item) => item.id === "publications").label, data.publicationsIntro)}
      <div class="year-stack">
        ${Object.entries(byYear)
          .map(
            ([year, papers]) => `
              <section class="year-section reveal">
                <h2>${escapeHtml(year)}</h2>
                <div class="line-list">
                  ${papers.map((paper) => publicationRow(paper)).join("")}
                </div>
              </section>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

function allMembers() {
  return getContent().memberGroups.flatMap((group) =>
    group.members.map((member) => ({ ...member, groupTitle: group.title })),
  );
}

function memberCard(member) {
  return `
    <a class="member-card reveal" href="#/members/${escapeHtml(member.id)}">
      <span class="avatar">${escapeHtml(member.name.slice(0, 1))}</span>
      <span>
        <strong>${escapeHtml(member.name)}</strong>
        <small>${escapeHtml(member.role)}</small>
        <em>${escapeHtml(member.status)}</em>
      </span>
    </a>
  `;
}

function renderMembers() {
  const data = getContent();
  return `
    <section class="page-shell">
      ${sectionHeader(data.nav.find((item) => item.id === "members").label, data.membersIntro)}
      <div class="member-groups">
        ${data.memberGroups
          .map(
            (group) => `
              <section class="member-group reveal">
                <h2>${escapeHtml(group.title)}</h2>
                <div class="member-grid">
                  ${group.members.map((member) => memberCard(member)).join("")}
                </div>
              </section>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderMemberDetail(id) {
  const data = getContent();
  const member = allMembers().find((item) => item.id === id);
  if (!member) return renderMembers();
  return `
    <section class="page-shell detail-shell">
      <a class="back-link" href="#/members">${escapeHtml(data.common.backMembers)}</a>
      <article class="profile reveal">
        <span class="avatar large">${escapeHtml(member.name.slice(0, 1))}</span>
        <div>
          <p class="section-kicker">${escapeHtml(member.groupTitle)}</p>
          <h1>${escapeHtml(member.name)}</h1>
          <p class="profile-role">${escapeHtml(member.role)}</p>
          <dl>
            <div>
              <dt>${escapeHtml(data.common.status)}</dt>
              <dd>${escapeHtml(member.status)}</dd>
            </div>
            <div>
              <dt>${state.lang === "zh" ? "去向" : "Destination"}</dt>
              <dd>${escapeHtml(member.destination)}</dd>
            </div>
            <div>
              <dt>${state.lang === "zh" ? "研究方向" : "Research Focus"}</dt>
              <dd>${escapeHtml(member.focus)}</dd>
            </div>
            ${
              member.email
                ? `<div><dt>${state.lang === "zh" ? "邮箱" : "Email"}</dt><dd><a href="mailto:${escapeHtml(member.email)}">${escapeHtml(member.email)}</a></dd></div>`
                : ""
            }
          </dl>
          <p class="profile-bio">${escapeHtml(member.bio)}</p>
        </div>
      </article>
    </section>
  `;
}

function newsRow(item) {
  const title = item.link
    ? `<a href="${escapeHtml(item.link)}" target="_blank" rel="noreferrer">${escapeHtml(item.title)}</a>`
    : escapeHtml(item.title);
  return `
    <article class="news-row reveal">
      <time>${escapeHtml(item.date)}</time>
      <span>${escapeHtml(item.type)}</span>
      <div>
        <h3>${title}</h3>
        <p>${escapeHtml(item.summary)}</p>
      </div>
    </article>
  `;
}

function renderNews() {
  const data = getContent();
  return `
    <section class="page-shell">
      ${sectionHeader(data.nav.find((item) => item.id === "news").label, data.newsIntro)}
      <div class="line-list news-list">
        ${data.news.map((item) => newsRow(item)).join("")}
      </div>
    </section>
  `;
}

function renderContact() {
  const data = getContent();
  return `
    <section class="contact-hero">
      <div class="contact-copy reveal">
        <p class="section-kicker">${escapeHtml(data.site.affiliation)}</p>
        <h1>${escapeHtml(data.contact.title)}</h1>
        <p>${escapeHtml(data.contact.summary)}</p>
      </div>
      <div class="contact-list reveal">
        ${data.contact.items
          .map((item) => {
            const value = item.href
              ? `<a href="${escapeHtml(item.href)}" ${item.href.startsWith("http") ? 'target="_blank" rel="noreferrer"' : ""}>${escapeHtml(item.value)}</a>`
              : `<span>${escapeHtml(item.value)}</span>`;
            return `<div><strong>${escapeHtml(item.label)}</strong>${value}</div>`;
          })
          .join("")}
      </div>
      <p class="contact-note reveal">${escapeHtml(data.contact.note)}</p>
    </section>
  `;
}

function observeReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
}

function render() {
  updateChrome();
  const [page, detail] = getRoute();
  const pages = {
    home: renderHome,
    research: renderResearch,
    publications: renderPublications,
    members: () => (detail ? renderMemberDetail(detail) : renderMembers()),
    news: renderNews,
    contact: renderContact,
  };
  app.innerHTML = (pages[page] || renderHome)();
  mobilePanel.classList.remove("open");
  mobilePanel.setAttribute("aria-hidden", "true");
  requestAnimationFrame(observeReveals);
}

langToggle.addEventListener("click", () => setLanguage(state.lang === "zh" ? "en" : "zh"));

menuToggle.addEventListener("click", () => {
  const open = !mobilePanel.classList.contains("open");
  mobilePanel.classList.toggle("open", open);
  mobilePanel.setAttribute("aria-hidden", String(!open));
});

window.addEventListener("hashchange", render);

if (!window.location.hash) window.location.hash = "#/home";
render();
