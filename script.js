const projects = [
  {title:"CME MDP 3.0 Multicast Feed Handler",category:"trading",label:"MARKET DATA",desc:"A low-latency feed handler and order book path built around SBE decoding, multicast delivery, and deterministic sequence recovery.",tags:["C++20","SBE","UDP multicast","Linux"],source:"https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-"},
  {title:"Strata — Sequenced Event Journal Server",category:"systems",label:"DISTRIBUTED SYSTEMS",desc:"A C++ storage server exploring sequenced events, durable journaling, replication, and deterministic recovery.",tags:["C++","Event sourcing","Replication","Linux"],source:"https://github.com/devthedevil/strata"},
  {title:"TradeSentinel",category:"trading",label:"RISK & EXECUTION",desc:"Real-time trading risk and execution analytics with a live demo and source repository.",tags:["Rust","C++","Python","WebSockets"],source:"https://github.com/devthedevil/tradesentinel",demo:"https://tradesentinel.vercel.app/"},
  {title:"Real-time Stock Market Analysis Pipeline",category:"trading",label:"DATA PIPELINE",desc:"A market data pipeline for streaming stock analysis and event processing.",tags:["Kafka","Python","SQL","Docker"],source:"https://github.com/devthedevil/Realtime-Stock-Market-Analysis"},
  {title:"Character Device Driver",category:"systems",label:"LINUX SYSTEMS",desc:"Linux character device driver work with a user space interface to device operations.",tags:["C","Linux kernel","Drivers"],source:"https://github.com/devthedevil/Character-Device-Driver"},
  {title:"EXPERIMENTAL OPERATING SYSTEM",category:"systems",label:"OPERATING SYSTEMS",desc:"An experimental operating system project focused on learning core OS structure and low-level interfaces.",tags:["C","Assembly","OS internals"],source:"https://github.com/devthedevil/EXPOS"},
  {title:"Oxide-HV",category:"systems",label:"SYSTEMS / RUST",desc:"A Rust systems project with an interactive technical demo.",tags:["Rust","Systems"],source:"https://github.com/devthedevil/oxide-hv",demo:"https://oxide-hv.vercel.app/"},
  {title:"Keystone — Transactional Key-Value Store",category:"systems",label:"STORAGE SYSTEMS",desc:"A Go transactional key-value store for control-plane metadata.",tags:["Go","Transactions","Storage"],source:"https://github.com/devthedevil/keystone"},
  {title:"16-Bit RISC Processor",category:"systems",label:"COMPUTER ARCHITECTURE",desc:"A compact processor design built as a hardware lab project.",tags:["RTL","Digital design","RISC"],source:"https://github.com/devthedevil/Hardware-lab"},
  {title:"Strangers",category:"software",label:"FULL-STACK APPLICATION",desc:"A social discovery application with a live web demo.",tags:["React","Web application"],source:"https://github.com/devthedevil/Strangers",demo:"https://strangers-react.vercel.app/"},
  {title:"AskMyStore",category:"software",label:"LANGGRAPH ORCHESTRATION",desc:"A conversational store assistant built around LangGraph orchestration.",tags:["LangGraph","LLM","Web application"],source:"https://github.com/devthedevil/AskMyStore",demo:"https://ask-my-store.vercel.app/"},
  {title:"LangChain Chat with Search",category:"software",label:"LLM APPLICATION",desc:"A LangChain application combining conversational interactions with search.",tags:["LangChain","Search","Python"],source:"https://github.com/devthedevil/LangChain-Chat-with-Search"},
  {title:"AgentFlow",category:"software",label:"AGENT ORCHESTRATION",desc:"An agent orchestration project built with the OpenAI Agent SDK.",tags:["Agent SDK","Orchestration"],source:"https://github.com/devthedevil/openAI-Agent-SDK"},
  {title:"AeroInvoice",category:"software",label:"DOCUMENT INTELLIGENCE",desc:"An API for AI-powered invoice ingestion and quote extraction.",tags:["API","Document processing","AI"],source:"https://github.com/devthedevil/aero-invoice-intelligence"},
  {title:"MetalCompositor",category:"software",label:"GRAPHICS / APPLE PLATFORMS",desc:"A graphics and compositing project built with Apple's Metal framework.",tags:["Metal","Graphics","Swift"],source:"https://github.com/devthedevil/metal-compositor"},
  {title:"AgentEval",category:"software",label:"AGENT EVALUATION",desc:"Evaluation tooling for measuring and improving agent behavior.",tags:["Swift","Agents","Evaluation"],source:"https://github.com/devthedevil/swift-agent-evals"},
  {title:"adserve",category:"software",label:"BACKEND SERVICE",desc:"An advertising service project with source available on GitHub.",tags:["Backend","Service"],source:"https://github.com/devthedevil/adserve"},
  {title:"HireLoop",category:"software",label:"APPLICATION",desc:"A hiring workflow application project.",tags:["Web application","Workflow"],source:"https://github.com/devthedevil/hireloop"},
  {title:"Pitch Perfect",category:"software",label:"IOS APPLICATION",desc:"An iOS app project with source available on GitHub.",tags:["iOS","Swift"],source:"https://github.com/devthedevil/Pitch_Perfect"},
  {title:"Tic Tac Toe",category:"software",label:"ANDROID APPLICATION",desc:"A native Android implementation of the classic strategy game.",tags:["Android","Mobile"],source:"https://github.com/devthedevil/TicTacToe-Game"},
  {title:"MCP",category:"software",label:"PROTOCOLS & TOOLS",desc:"An implementation project exploring the Model Context Protocol.",tags:["MCP","Integrations"],source:"https://github.com/devthedevil/MCP"},
  {title:"Voting App",category:"software",label:"CLOUD-NATIVE SYSTEMS",desc:"A voting application deployed with Kubernetes components.",tags:["Kubernetes","Containers"],source:"https://github.com/devthedevil/Kubernetes-K8"},
  {title:"Comparative Study of Movie Recommendation Systems",category:"research",label:"IEEE PUBLICATION",desc:"Published research comparing movie recommendation approaches; paper, notebook, and certificate are linked.",tags:["Research","Recommender systems","IEEE"],source:"https://github.com/devthedevil/Comparative-Study-of-Movie-Recommendation-System/blob/main/Netflix_Movie.ipynb",paper:"https://ieeexplore.ieee.org/document/10094480",certificate:"https://drive.google.com/file/d/1rayr6Cht6quyLUJOXWOAcBi_rxQp2Ol0/view"}
];

const grid = document.querySelector("#project-grid");
const htmlEscape = (value) => value.replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const ext = 'target="_blank" rel="noreferrer"';
grid.innerHTML = projects.map((p, i) => `<article class="project-card reveal" data-category="${p.category}"><div class="project-topline"><span class="project-category">${p.label}</span><span class="project-no">${String(i + 1).padStart(2,"0")}</span></div><h3>${p.title}</h3><p>${p.desc}</p><div class="project-tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div><div class="project-links"><a href="${p.source}" ${ext}>SourceCode</a>${p.demo ? `<a class="demo-link" href="${p.demo}" ${ext}>Technical Demo</a>` : ""}${p.paper ? `<a class="paper-link" href="${p.paper}" ${ext}>Paper</a>` : ""}${p.certificate ? `<a href="${p.certificate}" ${ext}>Certificate</a>` : ""}</div></article>`).join("");
document.querySelector("#project-total").textContent = String(projects.length).padStart(2,"0");

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } });
}, {threshold:.12});
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const valueNode = entry.target;
    const target = Number(valueNode.dataset.count);
    if (!Number.isFinite(target)) { observer.unobserve(valueNode); return; }
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reducedMotion ? 0 : 1150;
    const start = performance.now();
    const tick = now => {
      const progress = duration === 0 ? 1 : Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      valueNode.textContent = Math.round(target * eased).toLocaleString("en-US");
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    observer.unobserve(valueNode);
  });
}, {threshold:.6});
document.querySelectorAll("[data-count]").forEach(el => counterObserver.observe(el));

document.querySelectorAll(".filter-button").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter-button").forEach(b => b.classList.toggle("is-active", b === button));
  const filter = button.dataset.filter;
  document.querySelectorAll(".project-card").forEach(card => {
    const shown = filter === "all" || card.dataset.category === filter;
    card.hidden = !shown;
    if (shown) requestAnimationFrame(() => card.classList.add("is-visible"));
  });
}));

const focusLines = ['Market data products','Real-time clearing flows','Trusted TAQ data','Operational reliability'];
const focusNode = document.querySelector("#rotating-focus");
let focusIndex = 0;
setInterval(() => {
  focusNode.classList.add("focus-out");
  setTimeout(() => { focusIndex = (focusIndex + 1) % focusLines.length; focusNode.textContent = focusLines[focusIndex]; focusNode.classList.remove("focus-out"); }, 220);
}, 3200);

function updateClock(){
  const now = new Date();
  document.querySelector("#clock").textContent = new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(now)+" CT";
}
updateClock(); setInterval(updateClock,1000);
let eventCount = 2481906;
setInterval(() => { eventCount += Math.floor(Math.random()*18)+4; document.querySelector("#event-count").textContent = eventCount.toLocaleString("en-US"); }, 1600);

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-header nav");
menuButton.addEventListener("click", () => { const open = menuButton.getAttribute("aria-expanded") !== "true"; menuButton.setAttribute("aria-expanded",String(open)); nav.classList.toggle("is-open",open); });
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { menuButton.setAttribute("aria-expanded","false"); nav.classList.remove("is-open"); }));

// Keep card content and links authored as literal strings; escape visible user-facing labels.
// (URLs above are fixed portfolio destinations supplied by the portfolio owner.)
document.querySelectorAll(".project-card h3,.project-card p,.project-tags span").forEach(el => { el.textContent = el.textContent; });
