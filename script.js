// Навчальний тариф: змініть його відповідно до власного бізнес-плану.
const HOURLY_RATE = 300;
const portfolioItems = [
 {title:"Світла еко-вітальня",category:"living",description:"Натуральне дерево та м'які відтінки",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"},
 {title:"Мінімалістична спальня",category:"bedroom",description:"Спокійна атмосфера для відпочинку",image:"https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80"},
 {title:"Сучасна кухня",category:"kitchen",description:"Функціональність і природні фактури",image:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"},
 {title:"Затишна зона відпочинку",category:"living",description:"Тепле освітлення та зелений декор",image:"https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=900&q=80"},
 {title:"Спальня у природних тонах",category:"bedroom",description:"Лаконічні меблі та текстури дерева",image:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80"},
 {title:"Кухня-вітальня",category:"kitchen",description:"Відкритий простір для родини",image:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80"}
];
class Service{constructor(name,description,price){this.name=name;this.description=description;this.price=price}}
const services=[
 new Service("3D-візуалізація інтер'єру","Реалістичні зображення житлових і комерційних приміщень.","від 3 000 грн"),
 new Service("3D-візуалізація екстер'єру","Візуальне представлення фасадів і будівель.","від 4 000 грн"),
 new Service("3D-моделювання меблів","Цифрові моделі меблів та окремих предметів.","від 1 500 грн"),
 new Service("Концепт-дизайн","Підбір стилю, кольорів, матеріалів та атмосфери.","від 2 000 грн"),
 new Service("Планування простору","Розташування меблів і функціональних зон.","від 1 200 грн"),
 new Service("Підготовка презентації","Оформлення матеріалів для представлення проєкту.","від 1 000 грн")
];
function renderPortfolio(filter="all"){
 const grid=document.getElementById("portfolioGrid");grid.replaceChildren();
 portfolioItems.filter(x=>filter==="all"||x.category===filter).forEach(item=>{
  const card=document.createElement("article");card.className="portfolio-card";
  const img=document.createElement("img");img.src=item.image;img.alt=item.title;img.loading="lazy";
  const box=document.createElement("div"),title=document.createElement("h3"),desc=document.createElement("p");
  title.textContent=item.title;desc.textContent=item.description;box.append(title,desc);card.append(img,box);grid.append(card);
 });
}
function renderServices(query=""){
 const grid=document.getElementById("serviceGrid");grid.replaceChildren();
 const found=services.filter(s=>(s.name+" "+s.description).toLowerCase().includes(query.toLowerCase()));
 found.forEach(s=>{const card=document.createElement("article");card.className="service-card";const h=document.createElement("h3"),p=document.createElement("p"),price=document.createElement("p");h.textContent=s.name;p.textContent=s.description;price.className="price";price.textContent=s.price;card.append(h,p,price);grid.append(card)});
 document.getElementById("emptyServices").hidden=found.length>0;
}
document.querySelectorAll("[data-filter]").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll("[data-filter]").forEach(b=>b.classList.remove("active"));btn.classList.add("active");renderPortfolio(btn.dataset.filter)}));
document.getElementById("serviceSearch").addEventListener("input",e=>renderServices(e.target.value.trim()));
function calculatePrice(){const hours=Number(document.getElementById("hours").value),complexity=Number(document.getElementById("complexity").value),out=document.getElementById("calculationResult");if(!Number.isInteger(hours)||hours<1||hours>500){out.textContent="Введіть ціле число годин від 1 до 500.";return}const total=Math.round(hours*HOURLY_RATE*complexity);out.replaceChildren();const label=document.createElement("span"),amount=document.createElement("b"),details=document.createElement("small");label.textContent="Орієнтовна вартість:";amount.textContent=total.toLocaleString("uk-UA")+" грн";details.textContent=`${document.getElementById("projectType").value} • ${hours} год × ${HOURLY_RATE} грн × ${complexity}`;out.append(label,amount,details)}
document.getElementById("rateLabel").textContent=HOURLY_RATE+" грн/год";document.getElementById("calculateButton").addEventListener("click",calculatePrice);
document.querySelectorAll(".faq button").forEach(btn=>btn.addEventListener("click",()=>{const answer=btn.nextElementSibling;answer.hidden=!answer.hidden;btn.querySelector("span").textContent=answer.hidden?"＋":"−"}));
class Order{constructor(name,email,task){this.name=name;this.email=email;this.task=task;this.date=new Date()}}
document.getElementById("orderForm").addEventListener("submit",e=>{e.preventDefault();const name=document.getElementById("clientName").value.trim(),email=document.getElementById("clientEmail").value.trim(),task=document.getElementById("clientTask").value.trim(),message=document.getElementById("formMessage");if(name.length<2||task.length<5||!email.includes("@")){message.textContent="Перевірте правильність заповнення полів.";return}const order=new Order(name,email,task);message.textContent=`${order.name}, чернетку заявки сформовано ${order.date.toLocaleDateString("uk-UA")}. Заявка не надіслана: це демонстраційна версія.`;e.target.reset()});
const toggle=document.getElementById("menuToggle"),nav=document.getElementById("nav");toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open))});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}));
document.getElementById("year").textContent=new Date().getFullYear();renderPortfolio();renderServices();calculatePrice();


// Мінігра «Еко-дизайнер»
const gameQuestions = [
  { question: "Який матеріал найкраще підходить для екоінтер'єру?", answers: ["Натуральне дерево", "Глянцевий пластик", "Неоновий акрил"], correct: 0, note: "Дерево додає природної текстури й тепла." },
  { question: "Які кольори створюють спокійну природну атмосферу?", answers: ["Кислотно-рожевий і фіолетовий", "Бежевий, зелений і пісочний", "Суцільний металік"], correct: 1, note: "Природна палітра допомагає створити затишок." },
  { question: "Що варто додати, щоб оживити кімнату?", answers: ["Живі кімнатні рослини", "Більше пластикових декорацій", "Яскраві рекламні банери"], correct: 0, note: "Рослини додають інтер'єру свіжості та природності." },
  { question: "Яке освітлення найкраще підкреслює затишок?", answers: ["Холодне різке світло всюди", "Мерехтливі кольорові лампи", "М'яке тепле та природне світло"], correct: 2, note: "М'яке світло робить простір комфортнішим." },
  { question: "Який текстиль пасує до еко-дизайну?", answers: ["Льон і бавовна", "Пластикова плівка", "Металізована синтетика"], correct: 0, note: "Натуральні тканини підтримують природну концепцію." }
];

let gameIndex = 0;
let gamePoints = 0;
let gameAnswered = false;

function showGameQuestion() {
  const question = gameQuestions[gameIndex];
  document.getElementById("gameProgress").textContent = `Запитання ${gameIndex + 1} із ${gameQuestions.length}`;
  document.getElementById("gameScore").textContent = gamePoints;
  document.getElementById("gameProgressBar").style.width = `${((gameIndex + 1) / gameQuestions.length) * 100}%`;
  document.getElementById("gameQuestion").textContent = question.question;
  document.getElementById("gameFeedback").textContent = "Обери одну відповідь.";
  document.getElementById("nextQuestion").disabled = true;
  document.getElementById("nextQuestion").textContent = gameIndex === gameQuestions.length - 1 ? "Показати результат" : "Наступне запитання";
  document.getElementById("restartGame").hidden = true;
  gameAnswered = false;

  const answers = document.getElementById("gameAnswers");
  answers.replaceChildren();
  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "game-answer";
    button.textContent = answer;
    button.addEventListener("click", () => chooseGameAnswer(index));
    answers.appendChild(button);
  });
}

function chooseGameAnswer(selectedIndex) {
  if (gameAnswered) return;
  gameAnswered = true;
  const question = gameQuestions[gameIndex];
  const buttons = [...document.querySelectorAll(".game-answer")];
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === question.correct) button.classList.add("correct");
    else if (index === selectedIndex) button.classList.add("wrong");
  });

  const feedback = document.getElementById("gameFeedback");
  if (selectedIndex === question.correct) {
    gamePoints += 1;
    feedback.textContent = "Правильно! " + question.note;
  } else {
    feedback.textContent = "Не зовсім. " + question.note;
  }
  document.getElementById("gameScore").textContent = gamePoints;
  document.getElementById("nextQuestion").disabled = false;
}

document.getElementById("nextQuestion").addEventListener("click", () => {
  if (gameIndex < gameQuestions.length - 1) {
    gameIndex += 1;
    showGameQuestion();
  } else {
    document.getElementById("gameQuestion").textContent =
      gamePoints === 5 ? "Чудово! Ти справжній еко-дизайнер!" :
      gamePoints >= 3 ? "Гарний результат! Ти добре розумієш еко-дизайн." :
      "Спробуй ще раз — ідей для екоінтер'єру безліч!";
    document.getElementById("gameAnswers").replaceChildren();
    document.getElementById("gameFeedback").textContent = `Твій результат: ${gamePoints} із ${gameQuestions.length} балів.`;
    document.getElementById("gameProgress").textContent = "Гру завершено";
    document.getElementById("gameProgressBar").style.width = "100%";
    document.getElementById("nextQuestion").hidden = true;
    document.getElementById("restartGame").hidden = false;
  }
});

document.getElementById("restartGame").addEventListener("click", () => {
  gameIndex = 0;
  gamePoints = 0;
  document.getElementById("nextQuestion").hidden = false;
  showGameQuestion();
});
showGameQuestion();
<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
<script src="./js/shop-utils.js"></script>
<script src="./js/shop.js"></script>