const $ = selector => document.querySelector(selector);
const esc = value => String(value).replace(/[&<>"]/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"
}[char]));
const externalLink = 'target="_blank" rel="noopener noreferrer"';

document.title = `${DATA.name} | Portfolio`;
$("#description").content = `The personal portfolio of ${DATA.name}, featuring confirmed projects and credentials.`;
$("#brandName").textContent = DATA.name;
const initials = DATA.name.split(/\s+/).map(part => part[0]).join("").slice(0, 2).toUpperCase();
$("#initials").textContent = initials;
$("#footerInitials").textContent = initials;
$("#hname").textContent = DATA.name;
$("#htag").textContent = DATA.tagline;
$("#roleLine").textContent = (DATA.roles || []).join(" · ");
$("#roleLine").hidden = !DATA.roles || DATA.roles.length === 0;
$("#aboutText").textContent = DATA.aboutText || "";
$("#heroPhotoName").textContent = DATA.name.toUpperCase();
$("#aboutPhotoName").textContent = DATA.name.toUpperCase();

function setPhoto(image, alt) {
  image.alt = alt;
  image.addEventListener("load", () => {
    image.hidden = false;
    if (image.id === "navPhoto") $("#initials").hidden = true;
  });
  image.addEventListener("error", () => {
    image.hidden = true;
    if (image.id === "navPhoto") $("#initials").hidden = false;
    else image.closest("figure").hidden = true;
  });
  if (!DATA.photo) {
    image.hidden = true;
    if (image.id !== "navPhoto") image.closest("figure").hidden = true;
    return;
  }
  image.hidden = true;
  image.src = DATA.photo;
}
setPhoto($("#navPhoto"), "");
setPhoto($("#heroPhoto"), `Portrait of ${DATA.name}`);
setPhoto($("#aboutPhoto"), `${DATA.name}, portrait`);

$("#info").innerHTML = (DATA.info || []).filter(item => item.label && item.value).map(item => `
  <div class="infoItem"><dt>${esc(item.label)}</dt><dd>${esc(item.value)}</dd></div>`).join("");
$("#skillGrid").innerHTML = (DATA.skills || []).map(group => `
  <article class="skillCard">
    <h3>${esc(group.group)}</h3>
    ${group.items.map(skill => `<p><strong>${esc(skill.n)}</strong><small>${esc(skill.l)}</small></p>`).join("")}
  </article>`).join("");

const skillNames = (DATA.skills || []).flatMap(group => group.items.map(skill => skill.n)).slice(0, 4);
$("#orbitChips").innerHTML = skillNames.map(skill => `<span class="orbitChip">${esc(skill)}</span>`).join("");
$("#orbitChips").hidden = skillNames.length === 0;

$("#projList").innerHTML = (DATA.projects || []).map((project, index) => `
  <article class="projectCard">
    <div class="projectTopline"><span>${esc(project.status || (project.tags && project.tags[0]) || "PROJECT")}</span><span class="projectArrow" aria-hidden="true">↗</span></div>
    <h3>${esc(project.name)}</h3>
    <ul class="techList" aria-label="Project tags">${(project.tags || []).map(tag => `<li>${esc(tag)}</li>`).join("")}</ul>
    <div class="projectActions">
      <button class="projectPreview" type="button" data-project="${index}">Project details <span aria-hidden="true">↗</span></button>
      ${project.github ? `<a class="projectLink" href="${esc(project.github)}" ${externalLink}>GitHub repository <span aria-hidden="true">↗</span></a>` : ""}
      ${project.demo ? `<a class="projectLink" href="${esc(project.demo)}" ${externalLink}>Live demo <span aria-hidden="true">↗</span></a>` : ""}
    </div>
  </article>`).join("");
$("#githubMore").href = DATA.github || "#";
$("#githubMore").hidden = !DATA.github;

function renderCertificates() {
  const certificates = DATA.certificates || [];
  $("#certifications").hidden = certificates.length === 0;
  $("#certNav").hidden = certificates.length === 0;
  $("#certList").innerHTML = certificates.map((certificate, index) => `
    <article class="certCard">
      ${certificate.image ? `<button class="certPreview" type="button" data-cert="${index}" aria-label="Enlarge ${esc(certificate.title)} certificate"><img src="${esc(certificate.image)}" alt="${esc(certificate.title)} certificate" loading="lazy"></button>` : ""}
      <div class="certInfo">
        <span class="certIssuer">${esc(certificate.issuer)}</span>
        <strong>${esc(certificate.title)}</strong>
        <span class="certDate">${esc(certificate.date)}</span>
        ${certificate.link ? `<a href="${esc(certificate.link)}" ${externalLink}>View certificate ↗</a>` : ""}
      </div>
    </article>`).join("");
}
renderCertificates();

function renderAchievements() {
  const achievements = DATA.achievements || [];
  $("#achievements").hidden = achievements.length === 0;
  $("#achievementNav").hidden = achievements.length === 0;
  $("#achievementList").innerHTML = achievements.map(achievement => `
    <article class="achievementCard">
      <h3>${esc(achievement.title)}</h3>
      <p>${esc(achievement.detail)}</p>
      ${achievement.date ? `<small>${esc(achievement.date)}</small>` : ""}
    </article>`).join("");
}
renderAchievements();
document.querySelectorAll("main .section:not([hidden]) .sectionLabel span").forEach((number, index) => {
  number.textContent = String(index + 1).padStart(2, "0");
});

const socialLinks = [
  ["GitHub", DATA.github],
  ["LinkedIn", DATA.linkedin],
  ["Facebook", DATA.facebook]
].filter(([, url]) => Boolean(url));
$("#social").innerHTML = socialLinks.map(([name, url]) => `
  <a href="${esc(url)}" ${externalLink} aria-label="Visit my ${esc(name)} profile">${esc(name)} <span aria-hidden="true">↗</span></a>`).join("");
$("#social").hidden = socialLinks.length === 0;
$("#mail").href = DATA.email ? `mailto:${DATA.email}` : "";
$("#mailText").textContent = DATA.name ? `Email ${DATA.name.split(/\s+/)[0]}` : "Email";
$("#mail").hidden = !DATA.email;
$("#foot").textContent = `© ${new Date().getFullYear()} ${DATA.name}`;

const roles = DATA.roles || [];
const marquee = $("#footerMarquee");
marquee.hidden = roles.length === 0;
marquee.setAttribute("aria-label", roles.join(" · "));
$("#marqueeTrack").innerHTML = Array.from({ length: 4 }, () =>
  `<span class="marqueeGroup">${roles.map(role => `<span>${esc(role)}</span>`).join('<span class="marqueeStar" aria-hidden="true">✳</span>')}</span>`
).join("");

const modal = $("#modal");
function openModal(content) {
  $("#mbody").innerHTML = content;
  modal.showModal();
}
$("#projList").addEventListener("click", event => {
  const button = event.target.closest("[data-project]");
  if (!button) return;
  const project = DATA.projects[Number(button.dataset.project)];
  openModal(`
    <div class="modalCaption">
      <p class="certIssuer">${esc(project.status || (project.tags && project.tags[0]) || "PROJECT")}</p>
      <h2 id="modalTitle">${esc(project.name)}</h2>
      <p>${esc(project.desc || "")}</p>
      ${project.role ? `<p><strong>My role:</strong> ${esc(project.role)}</p>` : ""}
      ${(project.tags || []).length ? `<ul class="techList">${project.tags.map(tag => `<li>${esc(tag)}</li>`).join("")}</ul>` : ""}
      ${project.github ? `<a class="projectLink" href="${esc(project.github)}" ${externalLink}>GitHub repository ↗</a>` : ""}
      ${project.demo ? `<a class="projectLink" href="${esc(project.demo)}" ${externalLink}>Live demo ↗</a>` : ""}
    </div>`);
});
$("#certList").addEventListener("click", event => {
  const button = event.target.closest("[data-cert]");
  if (!button) return;
  const certificate = DATA.certificates[Number(button.dataset.cert)];
  openModal(`
    <img class="lightboxImage" src="${esc(certificate.image)}" alt="${esc(certificate.title)} certificate">
    <div class="modalCaption">
      <p class="certIssuer">${esc(certificate.issuer)}</p>
      <h2 id="modalTitle">${esc(certificate.title)}</h2>
      <p>${esc(certificate.date)}${certificate.certificateId ? ` · Certificate ID: ${esc(certificate.certificateId)}` : ""}</p>
    </div>`);
});
$("#close").addEventListener("click", () => modal.close());
modal.addEventListener("cancel", event => {
  event.preventDefault();
  modal.close();
});
addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.open) modal.close();
});
modal.addEventListener("click", event => {
  if (event.target === modal) modal.close();
});

const menu = $("#menu");
const nav = $("#links");
menu.addEventListener("click", () => {
  const expanded = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(expanded));
  menu.setAttribute("aria-label", expanded ? "Close navigation" : "Open navigation");
  nav.classList.toggle("open", expanded);
});
nav.addEventListener("click", event => {
  if (event.target.closest("a")) {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open navigation");
  }
});

const root = document.documentElement;
const themeButton = $("#theme");
function setTheme(theme) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
  themeButton.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
}
try {
  setTheme(localStorage.getItem("portfolio-theme") || "dark");
} catch (error) {
  setTheme("dark");
}
themeButton.addEventListener("click", () => {
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(theme);
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch (error) {
    // Theme switching remains available for this page view.
  }
});

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...nav.querySelectorAll('a[href^="#"]')];
const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("isVisible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".section:not([hidden])").forEach(section => {
    section.classList.add("reveal");
    revealObserver.observe(section);
  });
}
function updateScrollState() {
  const scrollable = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.width = `${scrollable > 0 ? (scrollY / scrollable) * 100 : 0}%`;
  let current = "";
  sections.filter(section => !section.hidden).forEach(section => {
    if (section.getBoundingClientRect().top < 170) current = section.id;
  });
  navLinks.forEach(link => link.classList.toggle("on", !link.hidden && link.hash === `#${current}`));
}
addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

const canvas = $("#grid");
const context = canvas.getContext("2d");
const points = [];
const pointer = { x: -1000, y: -1000 };
const spacing = 42;
let canvasWidth = 0;
let canvasHeight = 0;
function resizeCanvas() {
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvasWidth = innerWidth;
  canvasHeight = innerHeight;
  canvas.width = canvasWidth * ratio;
  canvas.height = canvasHeight * ratio;
  canvas.style.width = `${canvasWidth}px`;
  canvas.style.height = `${canvasHeight}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  points.length = 0;
  for (let x = spacing; x < canvasWidth; x += spacing) {
    for (let y = spacing; y < canvasHeight; y += spacing) points.push({ x, y });
  }
}
function drawGrid() {
  context.clearRect(0, 0, canvasWidth, canvasHeight);
  const style = getComputedStyle(root);
  const tint = style.getPropertyValue("--grid-dot").trim();
  for (const point of points) {
    const distance = Math.hypot(point.x - pointer.x, point.y - pointer.y);
    const glow = prefersReducedMotion ? 0 : Math.max(0, 1 - distance / 170);
    context.globalAlpha = 0.26 + glow * 0.6;
    context.fillStyle = glow > 0.05 ? style.getPropertyValue("--accent").trim() : tint;
    context.beginPath();
    context.arc(point.x, point.y, 1 + glow * 1.7, 0, Math.PI * 2);
    context.fill();
  }
  context.globalAlpha = 1;
  if (!prefersReducedMotion) requestAnimationFrame(drawGrid);
}
addEventListener("resize", resizeCanvas);
addEventListener("pointermove", event => {
  pointer.x = event.clientX;
  pointer.y = event.clientY;
}, { passive: true });
resizeCanvas();
if (prefersReducedMotion) drawGrid();
else requestAnimationFrame(drawGrid);
