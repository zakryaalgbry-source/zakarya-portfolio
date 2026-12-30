const langSwitch = document.getElementById("langSwitch");
let currentLang = "en";
function setLanguage(lang){
  currentLang = lang;
  document.documentElement.lang = lang;
  document.body.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-en][data-ar]").forEach(el=>{
    el.textContent = el.dataset[lang];
  });
  langSwitch.textContent = lang === "en" ? "العربية" : "English";
}
langSwitch.addEventListener("click",()=>setLanguage(currentLang === "en" ? "ar" : "en"));
document.getElementById("year").textContent = new Date().getFullYear();
setLanguage("en");
