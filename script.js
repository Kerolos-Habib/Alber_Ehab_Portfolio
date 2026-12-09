const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const langBtn=$("#lang"),themeBtn=$("#theme"),menuBtn=$("#menu"),mobile=$("#mobile");
function setLang(lang){document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";$$("[data-en]").forEach(el=>{const value=el.dataset[lang];if(value!==undefined)el.innerHTML=value});langBtn.textContent=lang==="ar"?"English":"عربي";localStorage.setItem("portfolio-lang",lang)}
langBtn.addEventListener("click",()=>setLang(document.documentElement.lang==="en"?"ar":"en"));
themeBtn.addEventListener("click",()=>{document.body.classList.toggle("dark");localStorage.setItem("portfolio-theme",document.body.classList.contains("dark")?"dark":"light")});
if(localStorage.getItem("portfolio-theme")==="dark")document.body.classList.add("dark");
setLang(localStorage.getItem("portfolio-lang")||"en");
menuBtn.addEventListener("click",()=>mobile.classList.toggle("open"));$$(".mobile a").forEach(a=>a.addEventListener("click",()=>mobile.classList.remove("open")));
$$(".filter").forEach(btn=>btn.addEventListener("click",()=>{$$(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");const f=btn.dataset.filter;$$(".project").forEach(p=>p.hidden=!(f==="all"||p.dataset.category===f))}));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});$$(".reveal").forEach(el=>observer.observe(el));
const topBtn=$("#top");window.addEventListener("scroll",()=>topBtn.classList.toggle("show",window.scrollY>500));topBtn.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));$("#year").textContent=new Date().getFullYear();
