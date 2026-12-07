"use strict";
const root=document.documentElement;
const english=root.lang==="en";
const themeToggle=document.querySelector(".theme-choice");
const hostPref=matchMedia("(prefers-color-scheme: dark)");
const syncTheme=()=>{themeToggle?.setAttribute("aria-pressed",String(root.dataset.theme==="dark"))};
syncTheme();
themeToggle?.addEventListener("click",()=>{
  const theme=root.dataset.theme==="dark"?"light":"dark";
  root.dataset.theme=theme;
  try{localStorage.setItem("aura-vitrine-theme",theme)}catch{}
  syncTheme();
});
hostPref.addEventListener?.("change",e=>{
  try{if(localStorage.getItem("aura-vitrine-theme"))return}catch{}
  root.dataset.theme=e.matches?"dark":"light";syncTheme();
});
document.querySelector(".price-picker")?.addEventListener("click",e=>{
  const b=e.target.closest("button[data-period]");
  if(!b)return;
  const p=b.closest(".pro");
  p.querySelectorAll("button[data-period]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
  p.querySelector(".price-amount").textContent=b.dataset.amount;
  p.querySelector(".price-unit").textContent=b.dataset.unit;
  p.querySelector(".price-detail").textContent=b.dataset.detail;
});
document.querySelectorAll("[data-copy]").forEach(b=>{
 if(!navigator.clipboard)return;
 b.hidden=false;
 b.addEventListener("click",async()=>{
   const n=document.getElementById(b.dataset.copy);
   if(!n)return;
   const status=b.parentElement.querySelector("[role=status]");
   try{await navigator.clipboard.writeText(n.textContent);status.textContent=english?"Copied.":"Copié."}
   catch{status.textContent=english?"Select and copy the command.":"Sélectionnez et copiez la commande."}
 });
});
const platform=document.querySelector("[data-platform-cta]");
if(platform){
 const os=navigator.userAgentData?.platform||navigator.userAgent;
 if(/Windows/i.test(os)){platform.href="/"+(english?"en/downloads":"telechargements")+"#windows"}
 else if(/Linux/i.test(os)&&!/Android/i.test(os)){platform.href="/"+(english?"en/downloads":"telechargements")+"#linux"}
}

const menu = document.querySelector(".menu");
menu?.addEventListener("click", (event) => {
  if (event.target.closest("a")) menu.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu?.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});

const viewport = document.querySelector(".demo-viewport");
const panel = document.querySelector(".aurora-disclosure");
if (panel && matchMedia("(max-width: 540px)").matches) panel.open = false;
if (viewport) {
  const slides = [...viewport.querySelectorAll(".sample")];
  const demo = viewport.closest(".showcase");
  const surface = viewport.closest(".window");
  const picker = demo.querySelector(".demo-pager");
  const prev = picker.querySelector('[data-step="-1"]');
  const next = picker.querySelector('[data-step="1"]');
  const dots = [...picker.querySelectorAll("[data-go]")];
  const mode = demo.querySelector("#demo-mode");
  const index = demo.querySelector("#demo-index");
  const live = demo.querySelector("#demo-status");
  const name = surface.querySelector("#window-name");
  const kind = surface.querySelector(".app-doc-kind");
  const question = surface.querySelector(".question");
  const response = surface.querySelector(".response");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const frames = english ? [
    ["doc", "Document", "Project report", "Text", "What are the next steps?", "Request quotes, review the report and prepare the presentation."],
    ["deck", "Presentation", "Project presentation", "Slides", "What does this slide communicate?", "Introduce the greenhouse, its budget and the next steps."],
    ["sheet", "Spreadsheet", "Project budget", "Sheet", "Which item costs the most?", "The structure: €450 in an estimated €700 budget."]
  ] : [
    ["doc","Document","Rapport de projet","Texte","Quelles sont les prochaines étapes ?","Demander les devis, relire le rapport, puis préparer la présentation."],
    ["deck","Présentation","Présentation du projet","Présentation","Quel est le message de cette diapositive ?","Présenter la serre, son budget et les étapes du projet."],
    ["sheet","Tableur","Budget du projet","Feuille","Quel poste pèse le plus ?","La structure : 450 € sur un budget prévisionnel de 700 €."],
  ];
  let selected = 0, target = null, timer, validAfter = 0;
  const clamp = i => Math.max(0, Math.min(i, frames.length - 1));
  function set(i, announce) {
    selected = clamp(i);
    const [key, label, title, type, ask, reply] = frames[selected];
    surface.dataset.view = key;
    name.textContent = title;
    kind.textContent = type;
    question.textContent = ask;
    response.textContent = reply;
    mode.textContent = label;
    index.textContent = (selected + 1) + " / " + frames.length;
    slides.forEach((s,j) => {
      s.setAttribute("aria-hidden", j === selected ? "false" : "true");
      dots[j].setAttribute("aria-current", j === selected ? "true" : "false");
    });
    prev.setAttribute("aria-disabled",selected === 0 ? "true" : "false");
    next.setAttribute("aria-disabled",selected === frames.length - 1 ? "true" : "false");
    if (announce) live.textContent = label + (english?", view ":", vue ") + (selected + 1) + (english?" of ":" sur ") + frames.length;
  }
  const left = i => slides[i].offsetLeft - slides[0].offsetLeft;
  function go(i) {
    i = clamp(i);
    if (i === selected && target === null) return;
    target = i;
    validAfter = performance.now() + 450;
    if (reduce.matches || Math.abs(viewport.scrollLeft - left(i)) < 1) {
      viewport.scrollLeft = left(i);
      settled();
    } else {
      viewport.scrollTo({left:left(i),behavior:"smooth"});
    }
  }
  const measured = () => slides.reduce((best,_,i) =>
    Math.abs(left(i)-viewport.scrollLeft)<Math.abs(left(best)-viewport.scrollLeft) ? i : best,0);
  function settled() {
    clearTimeout(timer);
    if (Math.abs(viewport.scrollLeft - left(measured())) > 1) return;
    const i = measured();
    if (target !== null && i !== target && performance.now() < validAfter) return;
    const changed = i !== selected;
    target = null;
    if (changed) set(i,true);
  }
  function handleScroll() {
    clearTimeout(timer);
    timer = setTimeout(settled, target === null ? 85 : Math.max(85, validAfter - performance.now()));
  }
  slides.forEach(s=>{s.hidden=false;});
  viewport.tabIndex = 0;
  viewport.setAttribute("role","region");
  viewport.classList.add("can-swipe");
  picker.hidden=false;
  demo.querySelector(".demo-position").hidden=false;
  set(0,false);
  viewport.addEventListener("scroll",handleScroll,{passive:true});
  viewport.addEventListener("scrollend",settled,{passive:true});
  viewport.addEventListener("pointerdown",()=>{target=null;},{passive:true});
  viewport.addEventListener("keydown",e=>{
    if(e.key==="ArrowLeft"||e.key==="ArrowRight"||e.key==="Home"||e.key==="End"){
      e.preventDefault();
      const n=target??selected;
      go(e.key==="Home"?0:e.key==="End"?frames.length-1:n+(e.key==="ArrowLeft"?-1:1));
    }
  });
  picker.addEventListener("click", e => {
    const b=e.target.closest("button");
    if(!b)return;
    go(b.hasAttribute("data-go") ? Number(b.dataset.go) : (target??selected)+Number(b.dataset.step));
  });
  if (typeof ResizeObserver==="function") {
    let width=viewport.clientWidth;
    new ResizeObserver(()=>{
      if (width===viewport.clientWidth) return;
      width=viewport.clientWidth;
      viewport.scrollLeft=left(target ?? selected);
    }).observe(viewport);
  }
}
