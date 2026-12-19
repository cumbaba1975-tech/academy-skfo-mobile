const sections={
 home:["Главная","Добро пожаловать! Выбери нужный раздел выше."],
 materials:["Материалы","Здесь будут размещаться учебные PDF, конспекты и полезные ссылки."],
 exams:["Экзамены","Здесь появятся вопросы, тесты и режим подготовки к экзаменам."],
 teachers:["Преподаватели","Здесь будет список преподавателей и их учебных материалов."],
 news:["Новости","Здесь будут новости и объявления академии."],
 profile:["Профиль","Личный кабинет и прогресс обучения появятся на следующем этапе."]
};
function go(section){
 const data=sections[section]||sections.home;
 document.getElementById("content-title").textContent=data[0];
 document.getElementById("content-text").textContent=data[1];
 document.querySelectorAll(".bottom-nav button").forEach(b=>b.classList.toggle("active",b.dataset.go===section));
 document.getElementById("content-area").scrollIntoView({behavior:"smooth",block:"start"});
}
document.querySelectorAll("[data-go]").forEach(button=>button.addEventListener("click",()=>go(button.dataset.go)));
if("serviceWorker" in navigator && location.protocol.startsWith("http")){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
