const pages={
  home:{title:"Главная"},
  materials:{title:"Учебные материалы",desc:"Здесь будут собраны конспекты, лекции, учебники и PDF-файлы академии.",note:"Следующий этап: добавим категории направлений, поиск и просмотр документов."},
  exams:{title:"Подготовка к экзаменам",desc:"Тренируйся отвечать на вопросы и проверяй свои знания.",note:"Следующий этап: создадим тесты с вариантами ответов, подсчётом баллов и сохранением результатов."},
  news:{title:"Новости академии",desc:"Важные объявления, события и новости учебной жизни.",note:"Следующий этап: подключим публикации, чтобы новости можно было обновлять без изменения приложения."},
  teachers:{title:"Преподаватели",desc:"Здесь появятся карточки преподавателей, дисциплины и учебные материалы.",note:"Раздел подготовлен для наполнения."},
  profile:{title:"Личный кабинет",desc:"Твой профиль и учебная активность.",note:"На следующем этапе добавим вход, регистрацию и сохранение прогресса."}
};
function showPage(key){
 const main=document.querySelector("#content");
 if(key==="home"){location.hash="";main.innerHTML=document.querySelector("#home-template")?.innerHTML||homeMarkup; }
 else {
  const p=pages[key]||pages.home;
  main.innerHTML=`<section class="page-view"><span class="eyebrow">АКАДЕМИЯ СКФО</span><h1>${p.title}</h1><p>${p.desc||""}</p><div class="placeholder">${p.note||"Выбери раздел, чтобы продолжить."}</div><button class="back-home" data-page="home">← На главную</button></section>`;
  location.hash=key;
 }
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===key));
 window.scrollTo({top:0,behavior:"smooth"});
}
const homeMarkup=document.querySelector("#content").innerHTML;
document.addEventListener("click",e=>{const b=e.target.closest("[data-page]");if(b)showPage(b.dataset.page)});
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(()=>{});
