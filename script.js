// ===== EDIT YOUR DETAILS HERE =====
const CONFIG = {
  email: "eswarimohanm9@gmail.com",
  linkedin: "",            // paste your LinkedIn profile URL
  github: "",              // paste your GitHub profile URL
  resume: "assets/resume.pdf",
  formEndpoint: ""         // e.g. a Formspree URL; empty = not connected
};
// Project status, links and optional image ("assets/projects/x.png") are editable.
const PROJECTS = [
  {name:"Vertex Docs Mobile",type:"Internship",cat:"AI-Integrated Mobile Application",icon:"📄",status:"Ongoing Team Project",
   desc:"An AI-integrated document management and PDF processing mobile application, which I am building in collaboration with my team (Team 3, App Development) at JM Vertex Technologies.",
   label:"My contributions",features:["AI chatbot integration","Mobile UI improvements","PDF processing feature integration","API connectivity","Application testing and debugging","Team collaboration and regular progress updates"],
   tech:["Flutter","Dart","Node.js","PostgreSQL","Prisma","Gemini API"]}
];
// Add only real certificates; the section appears automatically.
// {title:"", org:"", date:"", image:"assets/certificates/name.png", link:""}
const CERTIFICATES = [];

const SKILLS = {
  "Programming Languages":["Dart|dart","JavaScript|javascript","SQL|azuresqldatabase"],
  "Mobile App Frameworks":["Flutter|flutter","Material Design|materialui","Provider State Management"],
  "Backend & Databases":["Node.js|nodejs","Express.js|express","Firebase|firebase","PostgreSQL|postgresql","Prisma ORM|prisma"],
  "Development Tools":["Android Studio|androidstudio","Visual Studio Code|vscode","Git|git","GitHub|github","Postman|postman"],
  "APIs & Services":["RESTful APIs","JSON|json","Firebase Authentication","Google Maps API","Gemini API","Razorpay Integration"],
  "Other Skills":["Cross-Platform App Development","Responsive UI Design","CRUD Operations","App Testing","Debugging","Android APK Build & Deployment"]
};

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const chips = a => `<ul class="chips">${a.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;
const list = a => `<ul>${a.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;
let timer;
const toast = m => { $("#toast").textContent = m; clearTimeout(timer); timer = setTimeout(() => $("#toast").textContent = "", 6000); };

$("#skillGrid").innerHTML = Object.entries(SKILLS).map(([k, v]) => `<div class="card"><h3>${esc(k)}</h3><ul class="chips">${v.map(s => { const [n, i] = s.split("|"); return `<li>${i ? `<i class="devicon-${i}-plain" aria-hidden="true"></i>` : ""}${esc(n)}</li>`; }).join("")}</ul></div>`).join("");

$("#expList").innerHTML = [
  {co:"JM Vertex Technologies",when:"October 2026 – Present · Expected completion January 2027 · Remote",st:"Ongoing",project:"Vertex Docs Mobile App",
   items:["Contributing to cross-platform mobile application development using Flutter and Dart.","Working on responsive mobile UI and feature improvements.","Integrating AI chatbot features and backend APIs.","Working with Node.js, PostgreSQL and Prisma ORM.","Testing and debugging PDF processing features.","Supporting Android application testing, APK verification and staging deployment.","Collaborating with the development team and providing regular progress updates."],
   tech:["Flutter","Dart","Node.js","PostgreSQL","Prisma ORM","REST APIs","Gemini API"]},
  {co:"Zeptoware System Private Limited",when:"8 June 2026 – 8 July 2026",st:"Completed",
   items:["Completed a one-month internship in Mobile App Development.","Gained practical exposure to mobile application development.","Strengthened application development knowledge through internship training."],tech:[]}
].map(e => `<article class="card"><span class="badge">${e.st}</span><h3>Mobile App Development Intern · ${e.co}</h3><p class="muted">${e.when}${e.project ? "<br>Project: " + e.project : ""}</p>${list(e.items)}${chips(e.tech)}</article>`).join("");

$("#eduList").innerHTML = [
  ["Bachelor of Technology – Information Technology","Prathyusha Engineering College","Currently Pursuing · CGPA 8.24/10"],
  ["Higher Secondary Certificate – Class XII","Chennai Girls Higher Secondary School","State Board · 75.5%"],
  ["Secondary School Leaving Certificate – Class X","Chennai High School","State Board · 70.6%"]
].map(([a, b, c]) => `<article class="card"><h3>🎓 ${a}</h3><p>${b}</p><span class="badge">${c}</span></article>`).join("");

$("#strengthList").innerHTML = ["🧠 Problem-Solving","🤝 Team Collaboration","💬 Communication","🔄 Adaptability","📚 Quick & Continuous Learning","🔍 Attention to Detail","⏱️ Time Management","✅ Ownership & Accountability"].map(s => `<li>${s}</li>`).join("");

function showProjects(filter) {
  $("#projectGrid").innerHTML = PROJECTS.map((p, i) => filter !== "All" && p.type !== filter ? "" :
    `<article class="card"><div class="art">${p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy">` : p.icon}</div><span class="badge">${esc(p.status)}</span><h3>${esc(p.name)}</h3><p class="muted">${esc(p.cat)}</p><p>${esc(p.desc)}</p>${chips(p.tech)}<div class="actions"><button type="button" class="btn" data-i="${i}">View Details</button>${p.github ? `<a class="btn ghost" href="${esc(p.github)}">GitHub</a>` : ""}${p.demo ? `<a class="btn ghost" href="${esc(p.demo)}">Live Demo</a>` : ""}</div></article>`).join("");
}
showProjects("All");
$("#projectGrid").onclick = e => { const b = e.target.closest("[data-i]"); if (!b) return; const p = PROJECTS[b.dataset.i];
  $("#modalBody").innerHTML = `<span class="badge">${esc(p.status)}</span><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><p><b>${esc(p.label)}</b></p>${list(p.features)}${chips(p.tech)}`; $("#modal").showModal(); };

if (CERTIFICATES.length) {
  $("#certifications").hidden = false;
  $("#certGrid").innerHTML = CERTIFICATES.map(c => `<article class="card">${c.image ? `<div class="art"><img src="${esc(c.image)}" alt="${esc(c.title)}"></div>` : ""}<h3>${esc(c.title)}</h3><p>${esc(c.org)} · ${esc(c.date)}</p>${c.link ? `<a class="btn" href="${esc(c.link)}">View Certificate</a>` : ""}</article>`).join("");
}

const sections = ["home","about","skills","experience","projects","education","certifications","contact"].filter(id => id !== "certifications" || CERTIFICATES.length);
const links = sections.map(id => `<a href="#${id}">${id[0].toUpperCase() + id.slice(1)}</a>`).join("");
$("#menu").innerHTML = $("#footNav").innerHTML = links;

$$(".social").forEach(el => el.innerHTML = [["LinkedIn","in",CONFIG.linkedin],["GitHub","GH",CONFIG.github],["Email","✉",CONFIG.email && "mailto:" + CONFIG.email]]
  .map(([n, t, u]) => u ? `<a href="${esc(u)}" aria-label="${n}" title="${n}">${t}</a>` : `<button type="button" data-missing="${n}" aria-label="${n} link not added yet" title="${n} link not added yet">${t}</button>`).join(""));
document.addEventListener("click", e => { const m = e.target.closest("[data-missing]"); if (m) toast(m.dataset.missing + " link has not been added yet."); });
const missing = [!CONFIG.linkedin && "LinkedIn", !CONFIG.github && "GitHub"].filter(Boolean);
$("#missing").textContent = missing.length ? `[Placeholder] ${missing.join(" and ")} link to be added.` : "";
$("#mailText").textContent = CONFIG.email;
$("#copyMail").onclick = () => navigator.clipboard.writeText(CONFIG.email).then(() => toast("Email copied."), () => toast("Copy not allowed. Email: " + CONFIG.email));

$("#resume").onclick = async () => {
  try {
    const r = await fetch(CONFIG.resume);
    if (!r.ok) throw 0;
    const a = document.createElement("a"); a.href = URL.createObjectURL(await r.blob()); a.download = "Angaeaswari-M-Resume.pdf"; a.click();
  } catch { toast("Resume PDF is not available in this preview. It works on the hosted site with assets/resume.pdf."); }
};

$("#burger").onclick = () => $("#burger").setAttribute("aria-expanded", $("#menu").classList.toggle("open"));
$("#menu").onclick = () => { $("#menu").classList.remove("open"); $("#burger").setAttribute("aria-expanded", false); };

const root = document.documentElement;
try { root.dataset.theme = localStorage.getItem("theme") || "dark"; } catch {}
$("#theme").onclick = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; try { localStorage.setItem("theme", root.dataset.theme); } catch {} };

function spy() {
  let cur = "home";
  sections.forEach(id => { if ($("#" + id).getBoundingClientRect().top < innerHeight * .4) cur = id; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 5) cur = "contact";
  $$("#menu a").forEach(a => a.classList.toggle("active", a.hash === "#" + cur));
}
addEventListener("scroll", spy, {passive:true}); spy();

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }));
  $$("main section:not(.hero)").forEach(s => { s.classList.add("reveal"); io.observe(s); });
}

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!calm) {
  const roles = ["Mobile App Developer","Flutter Developer","AI Integration","Technology Enthusiast"]; let r = 0, n = 0, del = false;
  (function type() {
    const word = roles[r]; n += del ? -1 : 1; $("#role").textContent = word.slice(0, n);
    let wait = del ? 40 : 80;
    if (!del && n === word.length) { del = true; wait = 1400; } else if (del && n === 0) { del = false; r = (r + 1) % roles.length; }
    setTimeout(type, wait);
  })();
}

$("#form").onsubmit = async e => {
  e.preventDefault();
  const f = e.target, st = $("#status"); let bad;
  [...f.querySelectorAll("input,textarea")].forEach(i => { const ok = i.value.trim() && i.checkValidity(); i.setAttribute("aria-invalid", !ok); if (!ok && !bad) bad = i; });
  if (bad) { st.textContent = "Please fill every field with a valid value."; bad.focus(); return; }
  const d = Object.fromEntries(new FormData(f));
  if (!CONFIG.formEndpoint) {
    const url = `mailto:${CONFIG.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message + "\n\n" + d.name + " (" + d.email + ")")}`;
    st.innerHTML = `Not sent yet: this form is not connected to a mail service. <a href="${esc(url)}">Open it in your email app</a> or email ${esc(CONFIG.email)}.`;
    return;
  }
  try { const r = await fetch(CONFIG.formEndpoint, {method:"POST",headers:{Accept:"application/json"},body:new FormData(f)}); if (!r.ok) throw 0; f.reset(); st.textContent = "Message sent. Thank you!"; }
  catch { st.textContent = "Could not send. Please email " + CONFIG.email + "."; }
};
