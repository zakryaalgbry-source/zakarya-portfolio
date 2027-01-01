const langSwitch = document.getElementById("langSwitch");
const supported = ["en","ar","ru"];
function store(lang){try{localStorage.setItem("zakaryaPortfolioLanguage",lang)}catch(_){}}
function saved(){try{return localStorage.getItem("zakaryaPortfolioLanguage")}catch(_){return null}}
function setLanguage(lang){
  if(!supported.includes(lang))lang="en";
  document.documentElement.lang=lang;
  document.body.dir=lang==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-en][data-ar]").forEach(el=>{
    el.textContent=el.dataset[lang] || el.dataset.en || el.dataset.ar || "";
  });
  for(const [attr,prefix] of [["aria-label","aria"],["alt","alt"]]){
    document.querySelectorAll("[data-"+prefix+"-en]").forEach(el=>{
      el.setAttribute(attr,el.getAttribute("data-"+prefix+"-"+lang)||el.getAttribute("data-"+prefix+"-en"));
    });
  }
  if(langSwitch)langSwitch.value=lang;
  store(lang);
}
if(langSwitch)langSwitch.addEventListener("change",()=>setLanguage(langSwitch.value));
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
setLanguage(saved()||"en");
