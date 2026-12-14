// ==========================================
// КОСМОС. ТРАЕКТОРИЯ — ОСНОВНОЙ JAVASCRIPT
// ==========================================

// --- ОКНО РЕГИСТРАЦИИ ---
function showLogin() {
  const modal = document.getElementById("registerModal");
  if (modal) modal.style.display = "flex";
}

function closeRegister() {
  const modal = document.getElementById("registerModal");
  if (modal) modal.style.display = "none";
}

function registerUser(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.querySelector('input[name="firstName"]').value.trim();
  const surname = form.querySelector('input[name="lastName"]').value.trim();
  const email = form.querySelector('input[name="email"]').value.trim();
  const role = form.querySelector('select[name="role"]').value;

  closeRegister();
  form.reset();
  openDashboard(name, surname, email, role);
}

// --- ВСПОМОГАТЕЛЬНАЯ ФУНКЦИЯ ---
function safeText(value) {
  return String(value || "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

// --- ЛИЧНЫЕ КАБИНЕТЫ ---
function openDashboard(name, surname, email, role) {
  let dashboard = document.getElementById("dashboard");
  if (!dashboard) {
    dashboard = document.createElement("div");
    dashboard.id = "dashboard";
    document.body.appendChild(dashboard);
  }

  const content = {
    "Школьник": {
      description: "Открывай космос, изучай технологии и выбирай будущую профессию.",
      sections: [
        ["Мои уроки", "Образовательные материалы"],
        ["Профориентация", "Выбор профессии"],
        ["Образовательные программы", "Колледжи, вузы и специальности"],
        ["Конкурсы и олимпиады", "Новые возможности"],
        ["Мои достижения", "Мои результаты"],
        ["Моя траектория", "Мой путь в отрасль"]
      ]
    },
    "Студент колледжа": {
      description: "Развивай инженерные навыки и готовься к работе в отрасли.",
      sections: [
        ["Образовательные программы", "Моё обучение"],
        ["Инженерные проекты", "Практические разработки"],
        ["Практика", "Опыт на предприятиях"],
        ["Наставники", "Поддержка специалистов"],
        ["Моя карьера", "Профессиональное развитие"]
      ]
    },
    "Студент вуза": {
      description: "Применяй знания в исследованиях и открывай карьерные возможности.",
      sections: [
        ["Научные проекты", "Исследования и разработки"],
        ["Стажировки", "Профессиональный опыт"],
        ["Предприятия", "Организации отрасли"],
        ["Наставники", "Связь с экспертами"],
        ["Вакансии", "Карьерные предложения"]
      ]
    },
    "Наставник": {
      description: "Сопровождай будущих специалистов и помогай им развиваться.",
      sections: [
        ["Мои ученики", "Участники программы"],
        ["Консультации", "Встречи и поддержка"],
        ["Образовательные материалы", "Учебные ресурсы"],
        ["Проекты", "Инженерные разработки"],
        ["Мои мероприятия", "Встречи и занятия"]
      ]
    },
    "Представитель предприятия": {
      description: "Взаимодействуй с образовательными организациями и находи будущих специалистов.",
      sections: [
        ["Вакансии", "Карьерные предложения"],
        ["Стажировки", "Практика для студентов"],
        ["Поиск кандидатов", "Будущие специалисты"],
        ["Образовательное сотрудничество", "Связь с учебными заведениями"],
        ["Мероприятия", "Экскурсии и встречи"]
      ]
    }
  };

  const user = content[role] || content["Школьник"];
  const showPortfolio = (role === "Школьник" || role === "Студент колледжа" || role === "Студент вуза");

  let themeClass = "theme-student";
  if (role === "Наставник") themeClass = "theme-mentor";
  else if (role === "Представитель предприятия") themeClass = "theme-company";

  dashboard.className = "university-dashboard " + themeClass;

  dashboard.innerHTML = `
    <div class="uni-layout">
      <aside class="uni-sidebar">
        <div class="uni-logo"><span>✦</span> КОСМОС.<br>ТРАЕКТОРИЯ</div>
        <div class="uni-user">
          <div class="uni-avatar">✦</div>
          <strong>${safeText(name)} ${safeText(surname)}</strong>
          <small>${safeText(role)}</small>
        </div>
        <div class="uni-menu-title">ЛИЧНЫЙ КАБИНЕТ</div>
        <button class="uni-menu-item active" onclick="document.getElementById('uniHome').scrollIntoView()">
          <span>⌂</span> Главная
        </button>
        ${user.sections.map(section => `
          <button class="uni-menu-item" onclick="showSection('${section[0]}')">
            <span>›</span> ${section[0]}
          </button>
        `).join("")}
        <div class="uni-sidebar-bottom">
          <button class="uni-exit" onclick="closeDashboard()">← Выйти из кабинета</button>
        </div>
      </aside>

      <main class="uni-main" id="uniHome">
        <div class="uni-topbar">
          <div>
            <small>КОСМОС. ТРАЕКТОРИЯ / ЛИЧНЫЙ КАБИНЕТ</small>
            <p>Твоё образовательное пространство</p>
          </div>
          <div class="uni-top-avatar">✦</div>
        </div>
        <section class="uni-welcome">
          <div>
            <span class="uni-label">ТВОЯ ОБРАЗОВАТЕЛЬНАЯ ПЛАТФОРМА</span>
            <h1>Добро пожаловать,<br>${safeText(name)}!</h1>
            <p>${user.description}</p>
          </div>
          <div class="uni-welcome-icon">✦</div>
        </section>

        <section class="uni-section">
          <div class="uni-heading">
            <div>
              <span class="uni-label">ТВОИ ВОЗМОЖНОСТИ</span>
              <h2>Моё пространство</h2>
            </div>
          </div>
          <div class="uni-grid">
            ${user.sections.map((section, index) => `
              <article class="uni-card">
                <span class="uni-card-number">0${index + 1}</span>
                <h3>${section[0]}</h3>
                <p>${section[1]}</p>
                <button onclick="showSection('${section[0]}')">Перейти →</button>
              </article>
            `).join("")}
          </div>
        </section>

        <section class="uni-section">
          <div class="uni-heading">
            <div>
              <span class="uni-label">ТВОЁ РАЗВИТИЕ</span>
              <h2>Образовательная траектория</h2>
            </div>
          </div>
          <div class="uni-trajectory">
            <div class="uni-stage"><span>01</span><div>01</div><strong>Школа</strong></div>
            <div class="uni-stage"><span>02</span><div>02</div><strong>Колледж</strong></div>
            <div class="uni-stage"><span>03</span><div>03</div><strong>Вуз</strong></div>
            <div class="uni-stage"><span>04</span><div>04</div><strong>Предприятие</strong></div>
          </div>
          <p class="uni-muted">От первого знакомства с космосом до профессиональной деятельности.</p>
        </section>

        ${showPortfolio ? `
        <section class="uni-section">
          <div class="uni-heading">
            <div>
              <span class="uni-label">ТВОИ РЕЗУЛЬТАТЫ</span>
              <h2>Моё портфолио</h2>
            </div>
          </div>
          <div class="uni-portfolio-grid">
            <div class="uni-portfolio-card"><h3>Мои проекты</h3><p>Инженерные разработки и исследования</p></div>
            <div class="uni-portfolio-card"><h3>Достижения</h3><p>Конкурсы, дипломы и сертификаты</p></div>
            <div class="uni-portfolio-card"><h3>Мои документы</h3><p>Результаты обучения и подтверждения</p></div>
          </div>
          <div class="uni-add-achievement">
            <h3>Добавить достижение</h3>
            <input id="achievementTitle" placeholder="Название достижения">
            <textarea id="achievementDescription" placeholder="Краткое описание"></textarea>
            <select id="achievementType">
              <option value="Проект">Инженерный проект</option>
              <option value="Конкурс">Конкурс или олимпиада</option>
              <option value="Обучение">Обучение</option>
              <option value="Достижение">Достижение</option>
            </select>
            <button onclick="addAchievement()">+ Добавить в портфолио</button>
            <div id="achievementList"></div>
          </div>
        </section>
        ` : ""}

        <footer class="uni-footer">КОСМОС. ТРАЕКТОРИЯ · ТВОЙ ПУТЬ В КОСМИЧЕСКУЮ ОТРАСЛЬ</footer>
      </main>
    </div>
  `;

  dashboard.style.display = "block";
  const sectionPage = document.getElementById("sectionPage");
  if (sectionPage) sectionPage.style.display = "none";
  document.body.style.overflow = "hidden";
  window.scrollTo(0, 0);
}

function closeDashboard() {
  const dashboard = document.getElementById("dashboard");
  const page = document.getElementById("sectionPage");
  if (page) page.style.display = "none";
  if (dashboard) dashboard.style.display = "none";
  document.body.style.overflow = "auto";
  window.scrollTo(0, 0);
}

document.addEventListener("click", function(event) {
  const modal = document.getElementById("registerModal");
  if (event.target === modal) closeRegister();
});

// --- ИНФОРМАЦИЯ ДЛЯ РАЗДЕЛОВ ---
const sectionInformation = {
  "Мои уроки": {
    title: "Космические уроки",
    text: "Образовательные материалы для знакомства с ракетно-космической отраслью.",
    items: ["История отечественной космонавтики", "Основы устройства ракет и космических аппаратов", "Как устроена работа космодрома", "Спутники и их применение в современной жизни", "Профессии ракетно-космической отрасли"]
  },
  "Профориентация": {
    title: "Профориентация",
    text: "Знакомство с направлениями подготовки и профессиями космической отрасли.",
    items: ["Инженер-конструктор", "Инженер-технолог", "Инженер-испытатель", "Специалист по системам управления", "Программист и разработчик программного обеспечения", "Специалист по производству космической техники"]
  },
  "Образовательные программы": {
    title: "Образовательные программы",
    text: "Выбери направление подготовки и узнай, где можно получить образование для работы в ракетно-космической отрасли.",
    items: [
      "Московский государственный университет — физика, математика и научные исследования",
      "Московский политехнический университет — инженерные и технологические направления",
      "Московский физико-технический институт — физика и аэрокосмические технологии"
    ],
    details: [
      { title: "Ракетостроение и космическая техника", text: "Проектирование ракет, двигателей и космических аппаратов." },
      { title: "Радиоэлектроника и приборостроение", text: "Разработка спутниковых систем, приборов и оборудования." },
      { title: "Информационные технологии", text: "Программирование, моделирование и обработка космических данных." },
      { title: "Материаловедение", text: "Создание и испытание материалов для космической техники." },
      { title: "Автоматизация и системы управления", text: "Разработка систем управления ракетами и аппаратами." }
    ]
  },
  "Конкурсы и олимпиады": {
    title: "Конкурсы и олимпиады",
    text: "Возможность проверить знания, проявить инициативу и представить собственные разработки.",
    items: ["Предметные олимпиады по физике и математике", "Инженерные соревнования", "Научно-исследовательские проекты", "Конкурсы технического творчества", "Командные проектные мероприятия"]
  },
  "Мои достижения": {
    title: "Мои достижения",
    text: "Личное портфолио, в котором можно собирать результаты обучения и проектной деятельности.",
    items: ["Пройденные образовательные курсы", "Участие в конкурсах и олимпиадах", "Сертификаты и дипломы", "Выполненные инженерные проекты", "Полученные компетенции"]
  },
  "Моя траектория": {
    title: "Моя образовательная траектория",
    text: "Платформа помогает увидеть последовательность перехода от обучения к профессиональной деятельности.",
    items: ["Школа — знакомство с космосом и профориентация", "Колледж — получение профессиональных навыков", "Вуз — углублённая подготовка и научные проекты", "Предприятие — практика, стажировка и трудоустройство"]
  },
  "Инженерные проекты": {
    title: "Инженерные проекты",
    text: "Практическая работа над техническими задачами и развитие навыков командной работы.",
    items: ["Разработка макетов космических аппаратов", "Проектирование отдельных узлов и деталей", "Моделирование технических процессов", "Исследование материалов", "Подготовка проектной документации"]
  },
  "Практика": {
    title: "Практика на предприятиях",
    text: "Знакомство с реальным производством и возможность применить полученные знания.",
    items: ["Производственная практика", "Знакомство с инженерными подразделениями", "Посещение предприятий отрасли", "Работа над практическими заданиями", "Получение обратной связи от специалистов"]
  },
  "Наставники": {
    title: "Наставники",
    text: "Поддержка специалистов и помощь в выборе образовательного и профессионального пути.",
    items: ["Консультации по выбору профессии", "Помощь в разработке проектов", "Рекомендации по обучению", "Обсуждение карьерных возможностей", "Обратная связь по результатам работы"]
  },
  "Моя карьера": {
    title: "Моя карьера",
    text: "Планирование дальнейшего профессионального развития.",
    items: ["Выбор направления специализации", "Подготовка резюме", "Поиск стажировок", "Знакомство с работодателями", "Подготовка к собеседованию"]
  },
  "Научные проекты": {
    title: "Научные проекты",
    text: "Возможность участвовать в исследованиях и применять научные знания на практике.",
    items: ["Исследовательские работы", "Инженерные разработки", "Командные научные проекты", "Подготовка презентаций результатов", "Представление собственных разработок"]
  },
  "Стажировки": {
    title: "Стажировки",
    text: "Знакомство с возможностями профессионального развития на предприятиях отрасли.",
    items: ["Знакомство с направлениями стажировок", "Подготовка портфолио", "Отбор кандидатов", "Практические задания от работодателей", "Обратная связь по итогам стажировки"]
  },
  "Предприятия": {
    title: "Предприятия отрасли",
    text: "Знакомство с организациями ракетно-космической промышленности.",
    items: ["Производство ракетно-космической техники", "Разработка двигательных установок", "Создание космических аппаратов", "Испытания и контроль качества", "Научно-исследовательская деятельность"]
  },
  "Вакансии": {
    title: "Карьерные возможности",
    text: "Раздел для знакомства с профессиональными направлениями и предложениями работодателей.",
    items: ["Инженерные специальности", "Технологические направления", "Научно-исследовательская работа", "Производственные специальности", "Начальные позиции для молодых специалистов"]
  },
  "Мои ученики": {
    title: "Мои ученики",
    text: "Рабочее пространство наставника для сопровождения участников образовательной траектории.",
    items: ["Список сопровождаемых участников", "Индивидуальные цели обучения", "Результаты выполнения заданий", "Рекомендации по развитию", "История консультаций"]
  },
  "Консультации": {
    title: "Консультации",
    text: "Организация взаимодействия со школьниками и студентами.",
    items: ["Профориентационные встречи", "Разбор инженерных проектов", "Помощь в выборе специальности", "Консультации по карьерному развитию", "Обратная связь участникам"]
  },
  "Образовательные материалы": {
    title: "Образовательные материалы",
    text: "Материалы, которыми наставник может делиться с участниками платформы.",
    items: ["Учебные презентации", "Практические задания", "Методические рекомендации", "Материалы по инженерным специальностям", "Дополнительная литература"]
  },
  "Проекты": {
    title: "Проекты",
    text: "Сопровождение командной и индивидуальной проектной деятельности.",
    items: ["Постановка технических задач", "Формирование проектных команд", "Контроль этапов выполнения", "Оценка результатов", "Рекомендации по улучшению проектов"]
  },
  "Мои мероприятия": {
    title: "Мои мероприятия",
    text: "Планирование образовательных и профориентационных мероприятий.",
    items: ["Космические уроки", "Экскурсии на предприятия", "Профориентационные встречи", "Инженерные мастер-классы", "Проектные интенсивы"]
  },
  "Образовательное сотрудничество": {
    title: "Образовательное сотрудничество",
    text: "Взаимодействие предприятия со школами, колледжами и вузами для подготовки будущих специалистов.",
    items: ["Партнёрство с образовательными организациями", "Совместные образовательные программы", "Участие специалистов в занятиях", "Разработка практических заданий", "Поддержка инженерных проектов"]
  },
  "Поиск кандидатов": {
    title: "Поиск кандидатов",
    text: "Знакомство с потенциальными сотрудниками и молодыми специалистами.",
    items: ["Просмотр профессиональных портфолио", "Поиск по направлению подготовки", "Оценка проектного опыта", "Поиск участников стажировок", "Связь с образовательными организациями"]
  },
  "Мероприятия": {
    title: "Мероприятия предприятия",
    text: "Организация знакомства учащихся и студентов с производством.",
    items: ["Экскурсии на предприятие", "Дни открытых дверей", "Встречи с инженерами", "Профессиональные мастер-классы", "Презентации карьерных возможностей"]
  }
};

// --- ОТКРЫТИЕ И ЗАКРЫТИЕ РАЗДЕЛОВ ---
function showSection(title) {
  const info = sectionInformation[title];
  if (!info) {
    alert("Раздел пока находится в разработке: " + title);
    return;
  }

  let page = document.getElementById("sectionPage");
  if (!page) {
    page = document.createElement("div");
    page.id = "sectionPage";
    document.body.appendChild(page);
  }

  let detailsHTML = "";
  if (info.details) {
    detailsHTML = `
      <div class="details-grid">
        ${info.details.map(detail => `
          <div class="detail-card">
            <h3>${safeText(detail.title)}</h3>
            <p>${safeText(detail.text)}</p>
          </div>
        `).join("")}
      </div>
    `;
  }

  page.innerHTML = `
    <div class="section-page-header">
      <div class="logo">КОСМОС<span>.</span>ТРАЕКТОРИЯ</div>
      <button onclick="closeSection()">← Назад в кабинет</button>
    </div>
    <div class="section-page-content">
      <div class="section-label">РАЗДЕЛ ПЛАТФОРМЫ</div>
      <h1>${safeText(info.title)}</h1>
      <p class="section-intro">${safeText(info.text)}</p>
      ${detailsHTML}
      <div class="information-list">
        ${info.items.map((item, index) => `
          <div class="information-item">
            <span>${String(index + 1).padStart(2, "0")}</span>
            <p>${safeText(item)}</p>
          </div>
        `).join("")}
      </div>
      <div class="section-note">
        <h3>Следующий этап</h3>
        <p>В этом разделе будут размещаться подробные материалы, задания, мероприятия и результаты работы участников.</p>
      </div>
    </div>
  `;

  const dashboard = document.getElementById("dashboard");
  if (dashboard) dashboard.style.display = "none";

  page.style.display = "block";
  document.body.style.overflow = "auto";
  window.scrollTo(0, 0);
}

function closeSection() {
  const page = document.getElementById("sectionPage");
  const dashboard = document.getElementById("dashboard");
  if (page) page.style.display = "none";
  if (dashboard) dashboard.style.display = "block";
  document.body.style.overflow = "hidden";
  window.scrollTo(0, 0);
}

// --- ИНТЕРАКТИВНАЯ ТРАЕКТОРИЯ ---
const roadmapData = [
  {
    label: "ЭТАП 01",
    title: "Школьное образование",
    description: "Первое знакомство с ракетно-космической отраслью и выбор будущего направления.",
    tasks: ["Космические уроки и профориентация", "Углублённое изучение физики и математики", "Участие в олимпиадах и конкурсах", "Посещение экскурсий и встреч с инженерами"],
    result: "Выбор направления дальнейшего обучения."
  },
  {
    label: "ЭТАП 02",
    title: "Колледж",
    description: "Получение среднего профессионального образования и освоение практических навыков.",
    tasks: ["Изучение технических дисциплин", "Работа с оборудованием и инструментами", "Выполнение учебных инженерных проектов", "Прохождение практики на предприятиях"],
    result: "Получение профессиональных навыков и квалификации."
  },
  {
    label: "ЭТАП 03",
    title: "Высшее образование",
    description: "Углублённая инженерная и научная подготовка для работы в космической отрасли.",
    tasks: ["Изучение профильных инженерных дисциплин", "Участие в научных исследованиях", "Разработка дипломных и проектных работ", "Стажировки и взаимодействие с предприятиями"],
    result: "Получение высшего образования и подготовка к профессиональной деятельности."
  },
  {
    label: "ЭТАП 04",
    title: "Предприятие",
    description: "Переход к профессиональной деятельности в ракетно-космической отрасли.",
    tasks: ["Знакомство с работодателями", "Участие в программах стажировок", "Прохождение собеседований", "Работа над реальными производственными задачами"],
    result: "Трудоустройство и профессиональное развитие в отрасли."
  }
];

function selectPathStep(index) {
  const step = roadmapData[index];
  if (!step) return;
  document.querySelectorAll(".roadmap-step").forEach((button, i) => {
    button.classList.toggle("active", i === index);
  });
  const detail = document.getElementById("roadmapDetail");
  if (!detail) return;
  detail.innerHTML = `
    <div class="section-label">${step.label}</div>
    <h3>${step.title}</h3>
    <p>${step.description}</p>
    <ul>${step.tasks.map(task => `<li>${task}</li>`).join("")}</ul>
    <strong>Результат: ${step.result}</strong>
  `;detail.style.setProperty(
  "--roadmap-image",
  `url("${roadmapImages[index]}")`
);detail.style.setProperty(
  "--roadmap-image",
  `url("${roadmapImages[index]}")`
);
}

// --- КОСМИЧЕСКИЕ УРОКИ ---
const lessonDetails = [
  {
    title: "Как создают ракеты?",
    description: "Ракета-носитель — сложная инженерная система. Над её созданием работают конструкторы, технологи, программисты и испытатели.",
    topics: ["Этапы проектирования ракеты", "Создание и сборка конструкции", "Наземные испытания", "Запуск ракеты-носителя"]
  },
  {
    title: "Жизнь на орбите",
    description: "Космонавты работают на орбите, проводят научные эксперименты и обслуживают оборудование Международной космической станции.",
    topics: ["Устройство МКС", "Рабочий день космонавта", "Научные эксперименты", "Связь с Землёй"]
  },
  {
    title: "Спутники и исследования",
    description: "Искусственные спутники помогают наблюдать за Землёй, изучать атмосферу, передавать информацию и исследовать космос.",
    topics: ["Как устроен спутник", "Виды космических аппаратов", "Наблюдение за Землёй", "Спутниковая связь"]
  },
  {
    title: "Профессии космической отрасли",
    description: "В ракетно-космической отрасли работают специалисты разных направлений: от инженеров-конструкторов до программистов.",
    topics: ["Инженер-конструктор", "Инженер-технолог", "Инженер-программист", "Инженер-испытатель"]
  }
];

document.querySelectorAll(".lesson-card").forEach((card, index) => {
  card.style.cursor = "pointer";
  card.addEventListener("click", () => {
    const lesson = lessonDetails[index];
    if (!lesson) return;
    const oldWindow = document.getElementById("lesson-details-window");
    if (oldWindow) oldWindow.remove();
    const windowElement = document.createElement("div");
    windowElement.id = "lesson-details-window";
    windowElement.innerHTML = `
      <div class="lesson-popup">
        <button class="lesson-close" onclick="document.getElementById('lesson-details-window').remove()">×</button>
        <h2>${safeText(lesson.title)}</h2>
        <p>${safeText(lesson.description)}</p>
        <h3>Что ты узнаешь:</h3>
        <ul>${lesson.topics.map(topic => `<li>${safeText(topic)}</li>`).join("")}</ul>
        <p class="lesson-note">Изучай материалы, развивай навыки и открывай для себя космическую отрасль!</p>
      </div>
    `;
    document.body.appendChild(windowElement);
    windowElement.addEventListener("click", event => {
      if (event.target === windowElement) windowElement.remove();
    });
  });
});

// --- ДОБАВЛЕНИЕ ДОСТИЖЕНИЙ ---
function addAchievement() {
  const titleInput = document.getElementById("achievementTitle");
  const descriptionInput = document.getElementById("achievementDescription");
  const typeInput = document.getElementById("achievementType");
  const list = document.getElementById("achievementList");
  if (!titleInput || !descriptionInput || !typeInput || !list) return;

  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();
  const type = typeInput.value;

  if (!title) {
    alert("Пожалуйста, введи название достижения!");
    return;
  }

  const item = document.createElement("div");
  item.className = "achievement-item";
  const heading = document.createElement("strong");
  heading.textContent = type + ": " + title;
  const text = document.createElement("p");
  text.textContent = description || "Описание не указано";
  item.appendChild(heading);
  item.appendChild(text);
  list.prepend(item);

  titleInput.value = "";
  descriptionInput.value = "";
  typeInput.value = "Проект";
  titleInput.focus();
}

// ==========================================
// КАТАЛОГ УНИВЕРСИТЕТОВ
// ==========================================
const universities = {
  mgu: {
    name: "МГУ имени М.В. Ломоносова",
    city: "Москва",
    image: "https://fs.tonkosti.ru/sized/c800x800/48/e5/48e5ikv84eascgskcg04kcoww.jpg",
    description: "Московский государственный университет — один из крупнейших научно-образовательных центров России.",
    directions: ["Фундаментальная физика", "Математика и механика", "Астрономия", "Космические исследования", "Вычислительные технологии"],
    url: "https://www.msu.ru/"
  },
  mospolytech: {
    name: "Московский политехнический университет",
    city: "Москва",
    image: "https://mospolytech.ru/upload/iblock/4ea/cf50bnrw10pzp41oq6kdixk7ksylr75y/IMG_6526_1_.jpg",
    description: "Московский Политех готовит специалистов в области инженерии, машиностроения, робототехники и информационных технологий.",
    directions: ["Машиностроение", "Робототехника и автоматизация", "Информационные технологии", "Транспортные системы", "Инженерные технологии"],
    url: "https://mospolytech.ru/education/"
  },
  mipt: {
    name: "Московский физико-технический институт (МФТИ)",
    city: "Долгопрудный, Московская область",
    image: "https://studyinrussia.ru/storage/images/university-gallery/110/photo/pQRpBB2hY2Xsl45cU2QvFq7XJQboti2rGu4fq9Fe_s1.webp",
    description: "МФТИ готовит специалистов в области физики, математики, инженерии и высоких технологий.",
    directions: ["Геокосмические науки и технологии", "Техническая физика", "Космическая электроника", "Геоинформационные технологии", "Аэрокосмические исследования"],
    url: "https://fakt.mipt.ru/"
  }
};

function openUniversity(id) {
  const university = universities[id];
  if (!university) return;

  const heading = document.querySelector(".education-heading");
  const grid = document.querySelector(".education-grid");
  const detail = document.getElementById("university-detail");
  if (!detail) return;

  if (heading) heading.style.display = "none";
  if (grid) grid.style.display = "none";

  detail.style.display = "block";
  detail.innerHTML = `
    <div class="university-page">
      <button type="button" class="university-back" onclick="closeUniversity()">← Назад к университетам</button>
      <img class="university-photo" src="${university.image}" alt="${university.name}" onerror="this.style.display='none'">
      <div class="university-page-content">
        <span class="university-city">${university.city} · ВЫСШЕЕ ОБРАЗОВАНИЕ</span>
        <h2>${university.name}</h2>
        <p class="university-description">${university.description}</p>
        <h3>Направления подготовки</h3>
        <ul class="university-directions">
          ${university.directions.map(direction => `<li>${safeText(direction)}</li>`).join("")}
        </ul>
        <a class="university-link" href="${university.url}" target="_blank" rel="noopener noreferrer">Официальный сайт университета →</a>
      </div>
    </div>
  `;
  detail.scrollIntoView({ behavior: "smooth", block: "start" });
}

function closeUniversity() {
  const heading = document.querySelector(".education-heading");
  const grid = document.querySelector(".education-grid");
  const detail = document.getElementById("university-detail");
  if (detail) {
    detail.style.display = "none";
    detail.innerHTML = "";
  }
  if (heading) heading.style.display = "";
  if (grid) grid.style.display = "";
  const catalog = document.getElementById("education");
  if (catalog) catalog.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ФОТОГРАФИИ ДЛЯ ЧЕТЫРЁХ ЭТАПОВ */
const roadmapImages = [
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1400",
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1400",
  "https://n1s1.hsmedia.ru/b6/41/87/b6418764265b78190d8f711372aaf262/656x483_1_f4b6ff87a642de9a37c201a898a0873b@1400x1030_0xlGIhFFsh_6122522670118854457.jpg.webp",
  "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1400"
];
