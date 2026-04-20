// LeaveRight Calculator - Refactored

// Global function for delete button onclick
function deleteHistoryItem(index) {
    if (confirm('Are you sure you want to delete this calculation?')) {
        let recentCalculations = JSON.parse(localStorage.getItem('recentCalculations')) || [];
        recentCalculations.splice(index, 1);
        localStorage.setItem('recentCalculations', JSON.stringify(recentCalculations));
        // Refresh the page to update display
        location.reload();
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const form = document.getElementById('leave-calculator');
    const result = document.getElementById('result');
    const copyBtn = document.getElementById('copy-result');
    const downloadBtn = document.getElementById('download-result');
    const transportSelect = document.getElementById('transport');
    const walkingOptions = document.getElementById('walking-options');
    const addStopoverCheckbox = document.getElementById('add-stopover');
    const stopoverFields = document.getElementById('stopover-fields');
    const trafficSlider = document.getElementById('traffic');
    const trafficValue = document.getElementById('traffic-value');
    const gaugeCircle = document.getElementById('gauge-circle');
    const gaugeText = document.querySelector('.gauge-text');
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const mainContent = document.getElementById('main-content');
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    const pages = document.querySelectorAll('.page');
    const historyList = document.getElementById('history-list');
    const fullHistory = document.getElementById('full-history');
    const docsModal = document.getElementById('docs-modal');
    const closeModal = document.getElementById('close-modal');
    const docsLink = document.querySelector('a[data-page="docs"]');
    const themeSelect = document.getElementById('theme');
    const languageSelect = document.getElementById('language');
    const sidebarOpenButton = document.getElementById('sidebar-open-button');
    const authScreen = document.getElementById('auth-screen');
    const loginTab = document.getElementById('login-tab');
    const registerTab = document.getElementById('register-tab');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const logoutBtn = document.getElementById('logout-btn');

    // Translations
    const translations = {
        en: {
            'Departure Time Calculator': 'Departure Time Calculator',
            'Distance (km)': 'Distance (km)',
            'Transport': 'Transport',
            'Walking': 'Walking',
            'Driving': 'Driving',
            'Public Transport': 'Public Transport',
            'Walking Speed': 'Walking Speed',
            'Slow (3 km/h)': 'Slow (3 km/h)',
            'Fast (6 km/h)': 'Fast (6 km/h)',
            'Preparation Time': 'Preparation Time',
            'Easy (+5 min)': 'Easy (+5 min)',
            'Medium (+10 min)': 'Medium (+10 min)',
            'Hard (+20 min)': 'Hard (+20 min)',
            'Traffic Level (1-10)': 'Traffic Level (1-10)',
            'Arrival Time': 'Arrival Time',
            'Add Stopover': 'Add Stopover',
            'Stopover Distance (km)': 'Stopover Distance (km)',
            'Stopover Transport': 'Stopover Transport',
            'Calculate': 'Calculate',
            'Buffer:': 'Buffer:',
            'Copy Result': 'Copy Result',
            'Download as Text': 'Download as Text',
            'Calculation History': 'Calculation History',
            'Settings': 'Settings',
            'Auto-save form data': 'Auto-save form data',
            'Theme': 'Theme',
            'Dark': 'Dark',
            'Light': 'Light',
            'Language': 'Language',
            'English': 'English',
            'Русский': 'Русский',
            'Chinese': 'Chinese',
            'Spanish': 'Spanish',
            'French': 'French',
            'Home': 'Home',
            'Welcome Back': 'Welcome Back',
            'Create Account': 'Create Account',
            'Email': 'Email',
            'Password': 'Password',
            'Sign in to access LeaveRight dashboard.': 'Sign in to access LeaveRight dashboard.',
            'Register to start planning your route.': 'Register to start planning your route.',
            'Login': 'Login',
            'Register': 'Register',
            'Logout': 'Logout',
            'History': 'History',
            'Dev Documentation': 'Dev Documentation',
            'Recent Calculations': 'Recent Calculations',
            'Result copied to clipboard!': 'Result copied to clipboard!',
            'Functionality Description': 'The LeaveRight Alpha version is a functional web application that calculates precise departure times. Users input distance, transport mode (with sub-options like walking speed), and preparation buffer time (Easy/Medium/Hard). A unique "Traffic Slider" (1–10) simulates real-world delays using a dynamic multiplier. The system calculates the result and provides color-coded urgency feedback (Green/Yellow/Red) based on the remaining time. Key features include a collapsible sidebar, route history saved via Local Storage, a "Copy to Clipboard" function, and a multi-stopover option for complex trips.',
            'Development Description': 'The product was built using a modern stack of HTML5, CSS3, and JavaScript. I implemented a "Glassmorphism" UI to give the app a high-end, dashboard-like feel. The logic is handled by a modular JavaScript engine that calculates time using the formula: Time=(Distance/Speed)×Traffic+Buffer. A major technical challenge was ensuring data persistence; I solved this by using localStorage to sync the user\'s settings and history. I also used CSS Grid and Flexbox to ensure the app is fully responsive across all devices.',
            'Improvements Description': 'Based on sponsor feedback and initial testing, the core calculation engine works well, but there is room for growth. My primary goal for the final version is to replace the manual distance input with a live map integration (Google Maps or Leaflet API) to automate route planning. I also plan to add real-time weather data coefficients, as rain or snow impacts travel speed. Additionally, I will implement a "Dark/Light" theme toggle and push notifications to alert users exactly when it is time to leave.'
        },
        ru: {
            'Departure Time Calculator': 'Калькулятор времени отправления',
            'Distance (km)': 'Расстояние (км)',
            'Transport': 'Транспорт',
            'Walking': 'Пешком',
            'Driving': 'На машине',
            'Public Transport': 'Общественный транспорт',
            'Walking Speed': 'Скорость ходьбы',
            'Slow (3 km/h)': 'Медленно (3 км/ч)',
            'Fast (6 km/h)': 'Быстро (6 км/ч)',
            'Preparation Time': 'Время подготовки',
            'Easy (+5 min)': 'Легко (+5 мин)',
            'Medium (+10 min)': 'Средне (+10 мин)',
            'Hard (+20 min)': 'Трудно (+20 мин)',
            'Traffic Level (1-10)': 'Уровень трафика (1-10)',
            'Arrival Time': 'Время прибытия',
            'Add Stopover': 'Добавить остановку',
            'Stopover Distance (km)': 'Расстояние остановки (км)',
            'Stopover Transport': 'Транспорт остановки',
            'Calculate': 'Рассчитать',
            'Buffer:': 'Буфер:',
            'Copy Result': 'Копировать результат',
            'Download as Text': 'Скачать как текст',
            'Calculation History': 'История расчетов',
            'Settings': 'Настройки',
            'Auto-save form data': 'Автосохранение данных формы',
            'Theme': 'Тема',
            'Dark': 'Темная',
            'Light': 'Светлая',
            'Language': 'Язык',
            'English': 'English',
            'Русский': 'Русский',
            'Chinese': 'Китайский',
            'Spanish': 'Испанский',
            'French': 'Французский',
            'Dev Documentation': 'Документация разработчика',
            'Alpha Version Assessment': 'Оценка альфа-версии',
            'Alpha Product': 'Альфа-продукт',
            'Alpha Product Description': 'Этот рабочий прототип демонстрирует основную функцию LeaveRight: расчет времени отправления с использованием реалистичных условий пользователя.',
            'Supports walking, driving, public transport': 'Поддерживает пешком, на машине, общественный транспорт',
            'Adds buffer time for preparation': 'Добавляет время буфера для подготовки',
            'Simulates traffic level and delays': 'Симулирует уровень трафика и задержки',
            'Offers copy-to-clipboard and saved settings': 'Предлагает копирование в буфер и сохраненные настройки',
            'Functionality Demonstration': 'Демонстрация функциональности',
            'Functionality Description': 'Версия LeaveRight Alpha — это функциональное веб-приложение, которое рассчитывает точное время отправления. Пользователи вводят расстояние, вид транспорта (с подопциями, такими как скорость ходьбы) и время подготовки (Легко/Средне/Трудно). Уникальный \"Ползунок трафика\" (1–10) имитирует реальные задержки с использованием динамического множителя. Система рассчитывает результат и предоставляет цветовую обратную связь об срочности (Зеленый/Желтый/Красный) на основе оставшегося времени. Ключевые функции включают свертываемую боковую панель, историю маршрутов, сохраненную через Local Storage, функцию \"Копировать в буфер обмена\" и опцию мульти-остановок для сложных поездок.',
            'Distance entry': 'Ввод расстояния',
            'Transport type selection with speed logic': 'Выбор типа транспорта с логикой скорости',
            'Buffer time and traffic multiplier': 'Время буфера и множитель трафика',
            'Result display with colored urgency alert': 'Отображение результата с цветным предупреждением срочности',
            'Development Evidence': 'Свидетельства разработки',
            'Development Description': 'Продукт был создан с использованием современного набора HTML5, CSS3 и JavaScript. Я реализовал интерфейс \"Glassmorphism\", чтобы придать приложению премиум-класс вид. Логика обрабатывается модульным движком JavaScript, который вычисляет время по формуле: Время=(Расстояние/Скорость)×Трафик+Буфер. Главной технической проблемой было обеспечение сохранения данных; я решил это, используя localStorage для синхронизации настроек и истории пользователя. Я также использовал CSS Grid и Flexbox для полной адаптивности приложения на всех устройствах.',
            'HTML5 / CSS3 / JavaScript': 'HTML5 / CSS3 / JavaScript',
            'LocalStorage for state persistence': 'LocalStorage для сохранения состояния',
            'Form validation with friendly errors': 'Валидация формы с дружелюбными ошибками',
            'Sponsor interview included in the page': 'Интервью спонсора включено в страницу',
            'Improvements Plan': 'План улучшений',
            'Improvements Description': 'На основе обратной связи спонсора и начального тестирования основной расчетный движок работает хорошо, но есть место для роста. Моя основная цель для финальной версии — заменить ручной ввод расстояния интеграцией живой карты (Google Maps или Leaflet API) для автоматизации планирования маршрута. Я также планирую добавить коэффициенты данных о погоде в реальном времени, так как дождь или снег влияют на скорость передвижения. Кроме того, я реализую переключатель темы \"Темная/Светлая\" и push-уведомления, чтобы предупредить пользователей ровно в момент отправления.',
            'Working core calculation logic': 'Рабочая основная логика расчета',
            'Future improvement: real maps and traffic API': 'Будущее улучшение: реальные карты и API трафика',
            'Future improvement: responsive mobile flows': 'Будущее улучшение: адаптивные мобильные потоки',
            'Sponsor Interview': 'Интервью со спонсором',
            'Interview with Alinur - Project Sponsor': 'Интервью с Алинуром - спонсором проекта',
            'Q: What is your initial impression of the LeaveRight project?': 'В: Какое ваше первоначальное впечатление о проекте LeaveRight?',
            'The concept is excellent and addresses a real problem that affects students daily. I was impressed by how straightforward the solution is, yet effective. The timing calculation logic is sound and practical.': 'Концепция отличная и решает реальную проблему, которая влияет на студентов ежедневно. Меня впечатлило, насколько простое решение, но эффективное. Логика расчета времени надежна и практична.',
            'Q: Do you think this application has market value?': 'В: Считаете ли вы, что это приложение имеет рыночную ценность?',
            'Absolutely. The problem of being late is indeed relevant, especially among students. An application like this could be genuinely useful in everyday life. The target audience is clear, and the pain point is real.': 'Абсолютно. Проблема опоздания действительно актуальна, особенно среди студентов. Приложение вроде этого может быть действительно полезным в повседневной жизни. Целевая аудитория ясна, и больная точка реальна.',
            'Q: What are your thoughts on the user interface?': 'В: Что вы думаете о пользовательском интерфейсе?',
            'The simplicity of the interface is a significant advantage. Users don\'t want to waste time on complex settings. The clean design makes it accessible to everyone, regardless of technical skill level.': 'Простота интерфейса - значительное преимущество. Пользователи не хотят тратить время на сложные настройки. Чистый дизайн делает его доступным для всех, независимо от технического уровня.',
            'Q: What improvements would you suggest?': 'В: Какие улучшения вы бы предложили?',
            'For future versions, I recommend integrating real maps services like Google Maps and incorporating live traffic data. These features would make the application truly professional-grade and competitive in the market.': 'Для будущих версий я рекомендую интегрировать сервисы реальных карт, такие как Google Maps, и включить данные о живом трафике. Эти функции сделают приложение действительно профессиональным и конкурентоспособным на рынке.',
            'Q: Final thoughts?': 'В: Итоговые мысли?',
            'The project has genuine practical value. With the suggested improvements, this could become essential for time-conscious individuals. Keep the interface simple while expanding backend capabilities.': 'Проект имеет genuine практическую ценность. С предложенными улучшениями это может стать essential для людей, conscious времени. Держите интерфейс простым, расширяя backend возможности.',
            'Tech Stack': 'Технологический стек',
            'Frontend': 'Фронтенд',
            'Platform': 'Платформа',
            'Features': 'Функции',
            'Performance': 'Производительность',
            'Meet the Team': 'Встречайте команду',
            'Dair': 'Дайр',
            'Programming & Ideas': 'Программирование и идеи',
            'Core logic & calculations': 'Основная логика и расчеты',
            'Maulen': 'Маулан',
            'Design & UI/UX': 'Дизайн и UI/UX',
            'Visual identity & interface': 'Визуальная идентичность и интерфейс',
            'HTML5, CSS3, JavaScript': 'HTML5, CSS3, JavaScript',
            'Web Browser': 'Веб-браузер',
            'Smart Calculator': 'Умный калькулятор',
            'Fast & Responsive': 'Быстрый и отзывчивый'
        },
        zh: {
            'Departure Time Calculator': '出发时间计算器',
            'Distance (km)': '距离 (公里)',
            'Transport': '交通方式',
            'Walking': '步行',
            'Driving': '驾车',
            'Public Transport': '公共交通',
            'Walking Speed': '步行速度',
            'Slow (3 km/h)': '慢速 (3 公里/时)',
            'Fast (6 km/h)': '快速 (6 公里/时)',
            'Preparation Time': '准备时间',
            'Easy (+5 min)': '轻松 (+5 分钟)',
            'Medium (+10 min)': '中等 (+10 分钟)',
            'Hard (+20 min)': '困难 (+20 分钟)',
            'Traffic Level (1-10)': '交通等级 (1-10)',
            'Arrival Time': '到达时间',
            'Add Stopover': '添加中途停留',
            'Stopover Distance (km)': '中途停留距离 (公里)',
            'Stopover Transport': '中途停留交通方式',
            'Calculate': '计算',
            'Buffer:': '缓冲:',
            'Copy Result': '复制结果',
            'Download as Text': '下载为文本',
            'Calculation History': '计算历史',
            'Settings': '设置',
            'Auto-save form data': '自动保存表单数据',
            'Theme': '主题',
            'Dark': '深色',
            'Light': '浅色',
            'Language': '语言',
            'English': '英文',
            'Русский': '俄文',
            'Chinese': '中文',
            'Spanish': '西班牙语',
            'French': '法语',
            'Home': '首页',
            'History': '历史',
            'Dev Documentation': '开发文档',
            'Alpha Version Assessment': '阿尔法版本评估',
            'Alpha Product': '阿尔法产品',
            'Alpha Product Description': '这个工作原型演示了 LeaveRight 的核心功能：使用现实的用户条件计算出发时间。',
            'Supports walking, driving, public transport': '支持步行、驾驶、公共交通',
            'Adds buffer time for preparation': '添加准备缓冲时间',
            'Simulates traffic level and delays': '模拟交通水平和延迟',
            'Offers copy-to-clipboard and saved settings': '提供复制到剪贴板和保存设置',
            'Functionality Demonstration': '功能演示',
            'Functionality Description': 'LeaveRight Alpha 版本是一个功能齐全的网络应用程序，可以计算精确的出发时间。用户输入距离、交通方式（包括步行速度等子选项）和准备缓冲时间（简单/中等/困难）。独特的"流量滑块"（1-10）使用动态乘数模拟真实世界的延迟。系统根据剩余时间计算结果并提供彩色紧急反馈（绿色/黄色/红色）。关键功能包括可折叠的侧边栏、通过本地存储保存的路线历史、"复制到剪贴板"功能和用于复杂行程的多停靠点选项。',
            'Distance entry': '距离输入',
            'Transport type selection with speed logic': '具有速度逻辑的交通类型选择',
            'Buffer time and traffic multiplier': '缓冲时间和交通乘数',
            'Result display with colored urgency alert': '带有彩色紧急警报的结果显示',
            'Development Evidence': '开发证据',
            'Development Description': '该产品使用现代 HTML5、CSS3 和 JavaScript 堆栈构建。我实现了"玻璃形态"UI 以赋予应用程序高端的仪表板感觉。逻辑由模块化 JavaScript 引擎处理，使用公式计算时间：时间=（距离/速度）×交通×+缓冲。主要技术挑战是确保数据持久性；我通过使用 localStorage 来同步用户的设置和历史记录来解决这个问题。我还使用了 CSS Grid 和 Flexbox 来确保应用程序在所有设备上完全响应。',
            'HTML5 / CSS3 / JavaScript': 'HTML5 / CSS3 / JavaScript',
            'LocalStorage for state persistence': 'LocalStorage 用于状态持久化',
            'Form validation with friendly errors': '带有友好错误的表单验证',
            'Sponsor interview included in the page': '赞助商访谈包含在页面中',
            'Improvements Plan': '改进计划',
            'Improvements Description': '根据赞助商的反馈和初始测试，核心计算引擎运作良好，但有增长空间。我最终版本的主要目标是用实时地图集成（Google Maps 或 Leaflet API）替换手动距离输入以自动化路线规划。我还计划添加实时天气数据系数，因为下雨或下雪会影响速度。此外，我将实现"深色/浅色"主题切换和推送通知，以便在用户出发时准时提醒他们。',
            'Working core calculation logic': '工作的核心计算逻辑',
            'Future improvement: real maps and traffic API': '未来改进：真实地图和交通 API',
            'Future improvement: responsive mobile flows': '未来改进：响应式移动流程',
            'Future improvement: extended scheduling history': '未来改进：扩展调度历史',
            'Recent Calculations': '近期计算',
            'Result copied to clipboard!': '结果已复制到剪贴板！',
            'Welcome Back': '欢迎回来',
            'Create Account': '创建账户',
            'Email': '邮箱',
            'Password': '密码',
            'Sign in to access LeaveRight dashboard.': '登录以访问 LeaveRight 仪表盘。',
            'Register to start planning your route.': '注册以开始规划路线。',
            'Login': '登录',
            'Logout': '登出',
            'Sponsor Interview': '赞助商访谈',
            'Interview with Alinur - Project Sponsor': '与Alinur的访谈 - 项目赞助商',
            'Q: What is your initial impression of the LeaveRight project?': '问：您对LeaveRight项目的最初印象是什么？',
            'The concept is excellent and addresses a real problem that affects students daily. I was impressed by how straightforward the solution is, yet effective. The timing calculation logic is sound and practical.': '这个概念很棒，解决了学生日常面临的真正问题。我对这个解决方案的简单而有效印象深刻。时间计算逻辑合理且实用。',
            'Q: Do you think this application has market value?': '问：您认为这个应用程序有市场价值吗？',
            'Absolutely. The problem of being late is indeed relevant, especially among students. An application like this could be genuinely useful in everyday life. The target audience is clear, and the pain point is real.': '绝对的。迟到问题确实相关，尤其是在学生中。像这样的应用程序在日常生活中可能真正有用。目标受众明确，痛点真实。',
            'Q: What are your thoughts on the user interface?': '问：您对用户界面的看法是什么？',
            'The simplicity of the interface is a significant advantage. Users don\'t want to waste time on complex settings. The clean design makes it accessible to everyone, regardless of technical skill level.': '界面简单是一个显著优势。用户不想在复杂设置上浪费时间。干净的设计让每个人都能使用，无论技术水平如何。',
            'Q: What improvements would you suggest?': '问：您会建议什么改进？',
            'For future versions, I recommend integrating real maps services like Google Maps and incorporating live traffic data. These features would make the application truly professional-grade and competitive in the market.': '对于未来版本，我建议集成真实的地图服务，如Google Maps，并纳入实时交通数据。这些功能将使应用程序真正专业并在市场上具有竞争力。',
            'Q: Final thoughts?': '问：最终想法？',
            'The project has genuine practical value. With the suggested improvements, this could become essential for time-conscious individuals. Keep the interface simple while expanding backend capabilities.': '这个项目有真正的实用价值。通过建议的改进，它可能成为注重时间的人的必需品。保持界面简单，同时扩展后端能力。',
            'Tech Stack': '技术栈',
            'Frontend': '前端',
            'Platform': '平台',
            'Features': '功能',
            'Performance': '性能',
            'Meet the Team': '认识团队',
            'Dair': 'Dair',
            'Programming & Ideas': '编程和想法',
            'Core logic & calculations': '核心逻辑和计算',
            'Maulen': 'Maulen',
            'Design & UI/UX': '设计和UI/UX',
            'Visual identity & interface': '视觉身份和界面',
            'HTML5, CSS3, JavaScript': 'HTML5, CSS3, JavaScript',
            'Web Browser': '网页浏览器',
            'Smart Calculator': '智能计算器',
            'Fast & Responsive': '快速且响应式'
        },
        es: {
            'Departure Time Calculator': 'Calculadora de hora de salida',
            'Distance (km)': 'Distancia (km)',
            'Transport': 'Transporte',
            'Walking': 'Caminando',
            'Driving': 'Conducción',
            'Public Transport': 'Transporte público',
            'Walking Speed': 'Velocidad de caminata',
            'Slow (3 km/h)': 'Lento (3 km/h)',
            'Fast (6 km/h)': 'Rápido (6 km/h)',
            'Preparation Time': 'Tiempo de preparación',
            'Easy (+5 min)': 'Fácil (+5 min)',
            'Medium (+10 min)': 'Medio (+10 min)',
            'Hard (+20 min)': 'Difícil (+20 min)',
            'Traffic Level (1-10)': 'Nivel de tráfico (1-10)',
            'Arrival Time': 'Hora de llegada',
            'Add Stopover': 'Agregar parada',
            'Stopover Distance (km)': 'Distancia de parada (km)',
            'Stopover Transport': 'Transporte de parada',
            'Calculate': 'Calcular',
            'Buffer:': 'Margen:',
            'Copy Result': 'Copiar resultado',
            'Download as Text': 'Descargar como texto',
            'Calculation History': 'Historial de cálculos',
            'Settings': 'Ajustes',
            'Auto-save form data': 'Guardar datos automáticamente',
            'Theme': 'Tema',
            'Dark': 'Oscuro',
            'Light': 'Claro',
            'Language': 'Idioma',
            'English': 'Inglés',
            'Русский': 'Ruso',
            'Chinese': 'Chino',
            'Spanish': 'Español',
            'French': 'Francés',
            'Home': 'Inicio',
            'History': 'Historial',
            'Dev Documentation': 'Documentación',
            'Alpha Version Assessment': 'Evaluación de la versión alfa',
            'Alpha Product': 'Producto alfa',
            'Alpha Product Description': 'Este prototipo funcional demuestra la función principal de LeaveRight: calcular la hora de salida utilizando condiciones realistas del usuario.',
            'Supports walking, driving, public transport': 'Soporta caminar, conducir, transporte público',
            'Adds buffer time for preparation': 'Agrega tiempo de búfer para preparación',
            'Simulates traffic level and delays': 'Simula nivel de tráfico y retrasos',
            'Offers copy-to-clipboard and saved settings': 'Ofrece copiar al portapapeles y configuraciones guardadas',
            'Functionality Demonstration': 'Demostración de funcionalidad',
            'Functionality Description': 'La versión LeaveRight Alpha es una aplicación web funcional que calcula tiempos de salida precisos. Los usuarios ingresan la distancia, el modo de transporte (con subopciones como velocidad de caminata) y el tiempo de preparación (Fácil/Medio/Difícil). Un \"Deslizador de tráfico\" único (1-10) simula retrasos del mundo real usando un multiplicador dinámico. El sistema calcula el resultado y proporciona retroalimentación de urgencia codificada por color (Verde/Amarillo/Rojo) basada en el tiempo restante. Las características clave incluyen una barra lateral plegable, historial de rutas guardado a través del almacenamiento local, una función \"Copiar al portapapeles\" y una opción de múltiples paradas para viajes complejos.',
            'Distance entry': 'Entrada de distancia',
            'Transport type selection with speed logic': 'Selección de tipo de transporte con lógica de velocidad',
            'Buffer time and traffic multiplier': 'Tiempo de búfer y multiplicador de tráfico',
            'Result display with colored urgency alert': 'Visualización de resultados con alerta de urgencia coloreada',
            'Development Evidence': 'Evidencia de desarrollo',
            'Development Description': 'El producto fue construido usando una pila moderna de HTML5, CSS3 y JavaScript. Implementé una interfaz de usuario \"Glassmorphism\" para dar a la aplicación un aspecto tipo panel de alto nivel. La lógica se maneja mediante un motor JavaScript modular que calcula el tiempo usando la fórmula: Tiempo=(Distancia/Velocidad)×Tráfico+Buffer. Un desafío técnico importante fue garantizar la persistencia de datos; resolví esto usando localStorage para sincronizar la configuración e historial del usuario. También utilicé CSS Grid y Flexbox para garantizar que la aplicación sea totalmente responsiva en todos los dispositivos.',
            'HTML5 / CSS3 / JavaScript': 'HTML5 / CSS3 / JavaScript',
            'LocalStorage for state persistence': 'LocalStorage para persistencia de estado',
            'Form validation with friendly errors': 'Validación de formulario con errores amigables',
            'Sponsor interview included in the page': 'Entrevista del patrocinador incluida en la página',
            'Improvements Plan': 'Plan de mejoras',
            'Improvements Description': 'Basándome en comentarios del patrocinador y pruebas iniciales, el motor de cálculo central funciona bien, pero hay espacio para crecer. Mi objetivo principal para la versión final es reemplazar la entrada manual de distancia con una integración de mapas en vivo (Google Maps o API de Leaflet) para automatizar la planificación de rutas. También planeo agregar coeficientes de datos climáticos en tiempo real, ya que la lluvia o la nieve impactan la velocidad de viaje. Además, implementaré un toggle de tema \"Oscuro/Claro\" y notificaciones push para alertar a los usuarios exactamente cuándo es hora de partir.',
            'Working core calculation logic': 'Lógica de cálculo central funcional',
            'Future improvement: real maps and traffic API': 'Mejora futura: mapas reales y API de tráfico',
            'Future improvement: responsive mobile flows': 'Mejora futura: flujos móviles responsivos',
            'Future improvement: extended scheduling history': 'Mejora futura: historial de programación extendido',
            'Recent Calculations': 'Cálculos recientes',
            'Result copied to clipboard!': '¡Resultado copiado al portapapeles!',
            'Welcome Back': 'Bienvenido de nuevo',
            'Create Account': 'Crear cuenta',
            'Email': 'Correo electrónico',
            'Password': 'Contraseña',
            'Sign in to access LeaveRight dashboard.': 'Inicia sesión para acceder al panel LeaveRight.',
            'Register to start planning your route.': 'Regístrate para comenzar a planificar tu ruta.',
            'Login': 'Iniciar sesión',
            'Logout': 'Cerrar sesión',
            'Sponsor Interview': 'Entrevista del patrocinador',
            'Interview with Alinur - Project Sponsor': 'Entrevista con Alinur - Patrocinador del proyecto',
            'Q: What is your initial impression of the LeaveRight project?': 'P: ¿Cuál es tu primera impresión del proyecto LeaveRight?',
            'The concept is excellent and addresses a real problem that affects students daily. I was impressed by how straightforward the solution is, yet effective. The timing calculation logic is sound and practical.': 'El concepto es excelente y aborda un problema real que afecta a los estudiantes diariamente. Me impresionó lo sencillo que es la solución, pero efectiva. La lógica de cálculo de tiempo es sólida y práctica.',
            'Q: Do you think this application has market value?': 'P: ¿Crees que esta aplicación tiene valor de mercado?',
            'Absolutely. The problem of being late is indeed relevant, especially among students. An application like this could be genuinely useful in everyday life. The target audience is clear, and the pain point is real.': 'Absolutamente. El problema de llegar tarde es realmente relevante, especialmente entre estudiantes. Una aplicación como esta podría ser realmente útil en la vida cotidiana. La audiencia objetivo es clara, y el punto de dolor es real.',
            'Q: What are your thoughts on the user interface?': 'P: ¿Qué opinas de la interfaz de usuario?',
            'The simplicity of the interface is a significant advantage. Users don\'t want to waste time on complex settings. The clean design makes it accessible to everyone, regardless of technical skill level.': 'La simplicidad de la interfaz es una ventaja significativa. Los usuarios no quieren perder tiempo en configuraciones complejas. El diseño limpio lo hace accesible para todos, independientemente del nivel de habilidad técnica.',
            'Q: What improvements would you suggest?': 'P: ¿Qué mejoras sugerirías?',
            'For future versions, I recommend integrating real maps services like Google Maps and incorporating live traffic data. These features would make the application truly professional-grade and competitive in the market.': 'Para versiones futuras, recomiendo integrar servicios de mapas reales como Google Maps e incorporar datos de tráfico en vivo. Estas características harían que la aplicación sea realmente de grado profesional y competitiva en el mercado.',
            'Q: Final thoughts?': 'P: ¿Pensamientos finales?',
            'The project has genuine practical value. With the suggested improvements, this could become essential for time-conscious individuals. Keep the interface simple while expanding backend capabilities.': 'El proyecto tiene un valor práctico genuino. Con las mejoras sugeridas, podría convertirse en esencial para personas conscientes del tiempo. Mantén la interfaz simple mientras expandes las capacidades del backend.',
            'Tech Stack': 'Pila tecnológica',
            'Frontend': 'Frontend',
            'Platform': 'Plataforma',
            'Features': 'Características',
            'Performance': 'Rendimiento',
            'Meet the Team': 'Conoce al equipo',
            'Dair': 'Dair',
            'Programming & Ideas': 'Programación e ideas',
            'Core logic & calculations': 'Lógica central y cálculos',
            'Maulen': 'Maulen',
            'Design & UI/UX': 'Diseño y UI/UX',
            'Visual identity & interface': 'Identidad visual e interfaz',
            'HTML5, CSS3, JavaScript': 'HTML5, CSS3, JavaScript',
            'Web Browser': 'Navegador web',
            'Smart Calculator': 'Calculadora inteligente',
            'Fast & Responsive': 'Rápido y responsivo'
        },
        fr: {
            'Departure Time Calculator': 'Calculateur de départ',
            'Distance (km)': 'Distance (km)',
            'Transport': 'Transport',
            'Walking': 'Marche',
            'Driving': 'Conduite',
            'Public Transport': 'Transports en commun',
            'Walking Speed': 'Vitesse de marche',
            'Slow (3 km/h)': 'Lent (3 km/h)',
            'Fast (6 km/h)': 'Rapide (6 km/h)',
            'Preparation Time': 'Temps de préparation',
            'Easy (+5 min)': 'Facile (+5 min)',
            'Medium (+10 min)': 'Moyen (+10 min)',
            'Hard (+20 min)': 'Difficile (+20 min)',
            'Traffic Level (1-10)': 'Niveau de trafic (1-10)',
            'Arrival Time': 'Heure d\'arrivée',
            'Add Stopover': 'Ajouter une escale',
            'Stopover Distance (km)': 'Distance de l\'escale (km)',
            'Stopover Transport': 'Transport de l\'escale',
            'Calculate': 'Calculer',
            'Buffer:': 'Marge:',
            'Copy Result': 'Copier le résultat',
            'Download as Text': 'Télécharger en texte',
            'Calculation History': 'Historique des calculs',
            'Settings': 'Paramètres',
            'Auto-save form data': 'Enregistrer automatiquement les données',
            'Theme': 'Thème',
            'Dark': 'Sombre',
            'Light': 'Clair',
            'Language': 'Langue',
            'English': 'Anglais',
            'Русский': 'Russe',
            'Chinese': 'Chinois',
            'Spanish': 'Espagnol',
            'French': 'Français',
            'Home': 'Accueil',
            'History': 'Historique',
            'Dev Documentation': 'Documentation',
            'Alpha Version Assessment': 'Évaluation de la version alpha',
            'Alpha Product': 'Produit alpha',
            'Alpha Product Description': 'Ce prototype fonctionnel démontre la fonctionnalité principale de LeaveRight : calculer l\'heure de départ en utilisant des conditions utilisateur réalistes.',
            'Supports walking, driving, public transport': 'Prend en charge la marche, la conduite, les transports en commun',
            'Adds buffer time for preparation': 'Ajoute du temps tampon pour la préparation',
            'Simulates traffic level and delays': 'Simule le niveau de trafic et les retards',
            'Offers copy-to-clipboard and saved settings': 'Offre la copie dans le presse-papiers et les paramètres sauvegardés',
            'Functionality Demonstration': 'Démonstration de fonctionnalité',
            'Functionality Description': 'La version Alpha de LeaveRight est une application web fonctionnelle qui calcule les heures de départ précises. Les utilisateurs entrent la distance, le mode de transport (avec des sous-options comme la vitesse de marche) et le temps de préparation (Facile/Moyen/Difficile). Un \"curseur de trafic\" unique (1-10) simule les retards du monde réel en utilisant un multiplicateur dynamique. Le système calcule le résultat et fournit une rétroaction d\'urgence codée par couleur (Vert/Jaune/Rouge) en fonction du temps restant. Les fonctionnalités clés incluent une barre latérale réductible, un historique d\'itinéraire sauvegardé via le stockage local, une fonction \"Copier dans le presse-papiers\" et une option multi-arrêts pour les trajets complexes.',
            'Distance entry': 'Saisie de distance',
            'Transport type selection with speed logic': 'Sélection du type de transport avec logique de vitesse',
            'Buffer time and traffic multiplier': 'Temps tampon et multiplicateur de trafic',
            'Result display with colored urgency alert': 'Affichage des résultats avec alerte d\'urgence colorée',
            'Development Evidence': 'Preuves de développement',
            'Development Description': 'Le produit a été construit en utilisant une pile moderne de HTML5, CSS3 et JavaScript. J\'ai implémenté une interface utilisateur \"Glassmorphism\" pour donner à l\'application une sensation de tableau de bord haut de gamme. La logique est gérée par un moteur JavaScript modulaire qui calcule le temps à l\'aide de la formule : Temps=(Distance/Vitesse)×Trafic+Tampon. Un défi technique majeur était de garantir la persistance des données; j\'ai résolu ce problème en utilisant localStorage pour synchroniser les paramètres et l\'historique de l\'utilisateur. J\'ai également utilisé CSS Grid et Flexbox pour garantir que l\'application soit entièrement réactive sur tous les appareils.',
            'HTML5 / CSS3 / JavaScript': 'HTML5 / CSS3 / JavaScript',
            'LocalStorage for state persistence': 'LocalStorage pour la persistance d\'état',
            'Form validation with friendly errors': 'Validation de formulaire avec erreurs conviviales',
            'Sponsor interview included in the page': 'Entretien avec le sponsor inclus dans la page',
            'Improvements Plan': 'Plan d\'améliorations',
            'Improvements Description': 'En fonction des commentaires du parrain et des tests initiaux, le moteur de calcul principal fonctionne bien, mais il y a place à la croissance. Mon objectif principal pour la version finale est de remplacer l\'entrée manuelle de la distance par une intégration de carte en direct (Google Maps ou API Leaflet) pour automatiser la planification d\'itinéraire. Je prévois également d\'ajouter des coefficients de données météorologiques en temps réel, car la pluie ou la neige impactent la vitesse de déplacement. De plus, je mettrai en œuvre un bouton bascule de thème \"Sombre/Clair\" et des notifications push pour alerter les utilisateurs exactement au moment de partir.',
            'Working core calculation logic': 'Logique de calcul centrale fonctionnelle',
            'Future improvement: real maps and traffic API': 'Amélioration future : cartes réelles et API de trafic',
            'Future improvement: responsive mobile flows': 'Amélioration future : flux mobiles responsives',
            'Future improvement: extended scheduling history': 'Amélioration future : historique de planification étendu',
            'Recent Calculations': 'Calculs récents',
            'Result copied to clipboard!': 'Résultat copié dans le presse-papiers!',
            'Welcome Back': 'Bon retour',
            'Create Account': 'Créer un compte',
            'Email': 'Email',
            'Password': 'Mot de passe',
            'Sign in to access LeaveRight dashboard.': 'Connectez-vous pour accéder au tableau de bord LeaveRight.',
            'Register to start planning your route.': 'Inscrivez-vous pour commencer à planifier votre trajet.',
            'Login': 'Connexion',
            'Logout': 'Déconnexion',
            'Sponsor Interview': 'Entretien avec le sponsor',
            'Interview with Alinur - Project Sponsor': 'Entretien avec Alinur - Sponsor du projet',
            'Q: What is your initial impression of the LeaveRight project?': 'Q : Quelle est votre première impression du projet LeaveRight ?',
            'The concept is excellent and addresses a real problem that affects students daily. I was impressed by how straightforward the solution is, yet effective. The timing calculation logic is sound and practical.': 'Le concept est excellent et traite d\'un problème réel qui affecte les étudiants quotidiennement. J\'ai été impressionné par la simplicité de la solution, mais efficace. La logique de calcul du temps est solide et pratique.',
            'Q: Do you think this application has market value?': 'Q : Pensez-vous que cette application a une valeur marchande ?',
            'Absolutely. The problem of being late is indeed relevant, especially among students. An application like this could be genuinely useful in everyday life. The target audience is clear, and the pain point is real.': 'Absolument. Le problème d\'être en retard est effectivement pertinent, surtout parmi les étudiants. Une application comme celle-ci pourrait être vraiment utile dans la vie quotidienne. Le public cible est clair, et le point de douleur est réel.',
            'Q: What are your thoughts on the user interface?': 'Q : Quelles sont vos pensées sur l\'interface utilisateur ?',
            'The simplicity of the interface is a significant advantage. Users don\'t want to waste time on complex settings. The clean design makes it accessible to everyone, regardless of technical skill level.': 'La simplicité de l\'interface est un avantage significatif. Les utilisateurs ne veulent pas perdre de temps avec des paramètres complexes. Le design propre le rend accessible à tous, quel que soit le niveau de compétence technique.',
            'Q: What improvements would you suggest?': 'Q : Quelles améliorations suggéreriez-vous ?',
            'For future versions, I recommend integrating real maps services like Google Maps and incorporating live traffic data. These features would make the application truly professional-grade and competitive in the market.': 'Pour les versions futures, je recommande d\'intégrer des services de cartes réelles comme Google Maps et d\'incorporer des données de trafic en direct. Ces fonctionnalités rendraient l\'application vraiment professionnelle et compétitive sur le marché.',
            'Q: Final thoughts?': 'Q : Pensées finales ?',
            'The project has genuine practical value. With the suggested improvements, this could become essential for time-conscious individuals. Keep the interface simple while expanding backend capabilities.': 'Le projet a une valeur pratique authentique. Avec les améliorations suggérées, cela pourrait devenir essentiel pour les personnes conscientes du temps. Gardez l\'interface simple tout en développant les capacités backend.',
            'Tech Stack': 'Pile technologique',
            'Frontend': 'Frontend',
            'Platform': 'Plateforme',
            'Features': 'Fonctionnalités',
            'Performance': 'Performance',
            'Meet the Team': 'Rencontrez l\'équipe',
            'Dair': 'Dair',
            'Programming & Ideas': 'Programmation et idées',
            'Core logic & calculations': 'Logique centrale et calculs',
            'Maulen': 'Maulen',
            'Design & UI/UX': 'Design et UI/UX',
            'Visual identity & interface': 'Identité visuelle et interface',
            'HTML5, CSS3, JavaScript': 'HTML5, CSS3, JavaScript',
            'Web Browser': 'Navigateur web',
            'Smart Calculator': 'Calculateur intelligent',
            'Fast & Responsive': 'Rapide et réactif'
        }
    };

    // State
    let currentLanguage = 'en';
    let recentCalculations = JSON.parse(localStorage.getItem('recentCalculations')) || [];
    let currentPage = 'home';

    // Initialize
    loadSavedData();
    loadUserData();
    updateHistoryDisplay();
    updateSidebarHistory();
    setLanguage(currentLanguage);
    const savedTheme = localStorage.getItem('theme') || 'dark';
    themeSelect.value = savedTheme;
    handleThemeChange.call(themeSelect);
    initializeAuth();

    // Event Listeners
    transportSelect.addEventListener('change', handleTransportChange);
    trafficSlider.addEventListener('input', updateTrafficValue);
    addStopoverCheckbox.addEventListener('change', toggleStopoverFields);
    form.addEventListener('submit', handleCalculate);
    copyBtn.addEventListener('click', copyResult);
    downloadBtn.addEventListener('click', downloadResult);
    sidebarToggle.addEventListener('click', toggleSidebar);
    navLinks.forEach(link => link.addEventListener('click', handleNavClick));
    docsLink.addEventListener('click', openDocsModal);
    closeModal.addEventListener('click', closeDocsModal);
    window.addEventListener('click', handleOutsideClick);
    themeSelect.addEventListener('change', handleThemeChange);
    languageSelect.addEventListener('change', handleLanguageChange);
    sidebarOpenButton.addEventListener('click', openSidebar);
    loginTab.addEventListener('click', () => switchAuthTab('login'));
    registerTab.addEventListener('click', () => switchAuthTab('register'));
    loginForm.addEventListener('submit', handleLoginSubmit);
    registerForm.addEventListener('submit', handleRegisterSubmit);
    logoutBtn.addEventListener('click', handleLogout);

    // Functions
    function handleTransportChange() {
        walkingOptions.style.display = this.value === 'walking' ? 'block' : 'none';
    }

    function updateTrafficValue() {
        trafficValue.textContent = this.value;
    }

    function toggleStopoverFields() {
        stopoverFields.style.display = this.checked ? 'block' : 'none';
    }

    function handleCalculate(e) {
        e.preventDefault();

        const distance = parseFloat(document.getElementById('distance').value);
        const transport = document.getElementById('transport').value;
        const bufferType = document.getElementById('buffer').value;
        const trafficLevel = parseInt(document.getElementById('traffic').value);
        const arrivalTime = document.getElementById('arrival-time').value;

        let stopoverDistance = 0;
        let stopoverTransport = 'walking';

        if (addStopoverCheckbox.checked) {
            stopoverDistance = parseFloat(document.getElementById('stopover-distance').value) || 0;
            stopoverTransport = document.getElementById('stopover-transport').value;
        }

        // Validation
        if (!distance || distance <= 0) {
            showResult('⚠️ Distance must be a positive number', 'error');
            return;
        }

        if (!arrivalTime) {
            showResult('⚠️ Please select arrival time', 'error');
            return;
        }

        const now = new Date();
        const [arrH, arrM] = arrivalTime.split(':').map(Number);
        const arrivalDate = new Date();
        arrivalDate.setHours(arrH, arrM, 0, 0);
        if (arrivalDate < now) {
            showResult('⚠️ Arrival time is in the past. Time travel is not supported yet!', 'error');
            return;
        }

        // Calculate
        const calculation = calculateDepartureTime(distance, transport, bufferType, trafficLevel, arrivalTime, stopoverDistance, stopoverTransport);
        showResult(calculation.resultText, calculation.urgency);
        updateGauge(calculation.bufferPercentage);

        // Save calculation
        saveCalculation(calculation);
        saveFormData();

        // Show buttons
        copyBtn.style.display = 'inline-block';
        downloadBtn.style.display = 'inline-block';
    }

    function calculateDepartureTime(distance, transport, bufferType, trafficLevel, arrivalTime, stopoverDistance, stopoverTransport) {
        // Speeds
        const speeds = {
            walking: { slow: 3, fast: 6 },
            driving: 50,
            transit: 30
        };

        let speed = speeds[transport];
        if (transport === 'walking') {
            const walkingSpeed = document.querySelector('input[name="walking-speed"]:checked').value;
            speed = speeds.walking[walkingSpeed];
        }

        let stopoverSpeed = speeds[stopoverTransport];
        if (stopoverTransport === 'walking') {
            stopoverSpeed = speeds.walking.slow; // Default for stopover
        }

        // Buffer time
        const bufferMinutes = { easy: 5, medium: 10, hard: 20 }[bufferType];
        const bufferHours = bufferMinutes / 60;

        // Extra time
        let extraTime = 0;
        if (transport === 'driving') extraTime += 5 / 60; // parking
        if (transport === 'transit') extraTime += 10 / 60; // waiting

        // Traffic multiplier (non-linear)
        const trafficMultiplier = 1 + Math.pow(trafficLevel / 10, 2) * 0.5; // Exponential increase

        // Travel times
        let mainTravelTime = (distance / speed) * trafficMultiplier;
        let stopoverTravelTime = stopoverDistance ? (stopoverDistance / stopoverSpeed) * trafficMultiplier : 0;

        const totalTravelTime = mainTravelTime + stopoverTravelTime;
        const totalTimeHours = totalTravelTime + bufferHours + extraTime;

        // Parse arrival time
        const [hours, minutes] = arrivalTime.split(':').map(Number);
        const arrivalMinutes = hours * 60 + minutes;
        const departureMinutes = arrivalMinutes - (totalTimeHours * 60);

        // Handle previous day
        let displayDepartureMinutes = departureMinutes;
        let dayInfo = '';
        if (departureMinutes < 0) {
            displayDepartureMinutes = 1440 + departureMinutes;
            dayInfo = ' (previous day)';
        }

        const departureHours = Math.floor(displayDepartureMinutes / 60);
        const departureMins = Math.floor(displayDepartureMinutes % 60);
        const formattedHours = String(departureHours).padStart(2, '0');
        const formattedMins = String(departureMins).padStart(2, '0');

        const resultText = `⏰ Leave at: ${formattedHours}:${formattedMins}${dayInfo}`;

        // Urgency
        const timeDiff = arrivalMinutes - departureMinutes;
        const urgency = timeDiff <= 5 && timeDiff > 0 ? 'urgent' : 'safe';

        // Buffer percentage (inverse of urgency)
        const bufferPercentage = Math.max(0, Math.min(100, (timeDiff / 60) * 100)); // Assuming 1 hour buffer max

        return {
            resultText,
            urgency,
            bufferPercentage,
            distance,
            transport,
            bufferType,
            trafficLevel,
            arrivalTime,
            stopoverDistance,
            stopoverTransport,
            departureTime: `${formattedHours}:${formattedMins}${dayInfo}`
        };
    }

    function showResult(text, urgency) {
        result.textContent = text;
        result.className = `result-box ${urgency}`;
    }

    function updateGauge(percentage) {
        const circumference = 2 * Math.PI * 50;
        const offset = circumference - (percentage / 100) * circumference;
        gaugeCircle.style.strokeDashoffset = offset;
        gaugeText.textContent = `Buffer: ${Math.round(percentage)}%`;
    }

    function saveCalculation(calc) {
        recentCalculations.unshift(calc);
        if (recentCalculations.length > 5) recentCalculations.pop();
        localStorage.setItem('recentCalculations', JSON.stringify(recentCalculations));
        updateHistoryDisplay();
        updateSidebarHistory();
    }

    function updateHistoryDisplay() {
        if (currentPage === 'history') {
            fullHistory.innerHTML = recentCalculations.map((calc, index) => `
                <div class="history-item">
                    <p><strong>Departure:</strong> ${calc.departureTime}</p>
                    <p><strong>Distance:</strong> ${calc.distance} km (${calc.transport})</p>
                    <p><strong>Arrival:</strong> ${calc.arrivalTime}</p>
                    ${calc.stopoverDistance ? `<p><strong>Stopover:</strong> ${calc.stopoverDistance} km (${calc.stopoverTransport})</p>` : ''}
                    <p><strong>Buffer:</strong> ${calc.bufferType} | Traffic: ${calc.trafficLevel}/10</p>
                    <button class="delete-history-btn" onclick="deleteHistoryItem(${index})">Delete</button>
                </div>
            `).join('');
        }
    }

    function updateSidebarHistory() {
        historyList.innerHTML = recentCalculations.slice(0, 5).map(calc => `
            <li>${calc.departureTime} - ${calc.distance}km</li>
        `).join('');
    }

    function copyResult() {
        navigator.clipboard.writeText(result.textContent).then(() => {
            alert(translations[currentLanguage]['Result copied to clipboard!'] || 'Result copied to clipboard!');
        });
    }

    function downloadResult() {
        const data = `LeaveRight Calculation\n\n${result.textContent}\n\nDetails:\n${recentCalculations[0] ? Object.entries(recentCalculations[0]).map(([k, v]) => `${k}: ${v}`).join('\n') : ''}`;
        const blob = new Blob([data], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'leave-right-schedule.txt';
        a.click();
        URL.revokeObjectURL(url);
    }

    function saveFormData() {
        const data = {
            distance: document.getElementById('distance').value,
            transport: document.getElementById('transport').value,
            buffer: document.getElementById('buffer').value,
            traffic: document.getElementById('traffic').value,
            arrivalTime: document.getElementById('arrival-time').value,
            walkingSpeed: document.querySelector('input[name="walking-speed"]:checked')?.value || 'slow',
            addStopover: addStopoverCheckbox.checked,
            stopoverDistance: document.getElementById('stopover-distance').value,
            stopoverTransport: document.getElementById('stopover-transport').value
        };
        localStorage.setItem('leaveRightData', JSON.stringify(data));
    }

    function loadSavedData() {
        const saved = localStorage.getItem('leaveRightData');
        if (saved) {
            const data = JSON.parse(saved);
            document.getElementById('distance').value = data.distance || '';
            document.getElementById('transport').value = data.transport || 'walking';
            document.getElementById('buffer').value = data.buffer || 'medium';
            document.getElementById('traffic').value = data.traffic || 1;
            document.getElementById('arrival-time').value = data.arrivalTime || '';
            trafficValue.textContent = data.traffic || 1;

            if (data.walkingSpeed) {
                document.querySelector(`input[name="walking-speed"][value="${data.walkingSpeed}"]`).checked = true;
            }

            addStopoverCheckbox.checked = data.addStopover || false;
            document.getElementById('stopover-distance').value = data.stopoverDistance || '';
            document.getElementById('stopover-transport').value = data.stopoverTransport || 'walking';

            toggleStopoverFields.call(addStopoverCheckbox);
            handleTransportChange.call(transportSelect);
        }
    }

    function loadUserData() {
        const savedEmail = localStorage.getItem('leaveRightEmail');
        const savedPassword = localStorage.getItem('leaveRightPassword');
        if (savedEmail && savedPassword) {
            document.getElementById('login-email').value = savedEmail;
            document.getElementById('login-password').value = savedPassword;
        }
    }

    function deleteHistoryItem(index) {
        if (confirm('Are you sure you want to delete this calculation?')) {
            recentCalculations.splice(index, 1);
            localStorage.setItem('recentCalculations', JSON.stringify(recentCalculations));
            updateHistoryDisplay();
            updateSidebarHistory();
        }
    }

    function initializeAuth() {
        // Always start with auth screen
        authScreen.style.display = 'flex';
        mainContent.style.display = 'none';
        sidebar.classList.add('collapsed');
        sidebarOpenButton.classList.add('active');
    }

    function openSidebar() {
        sidebar.classList.remove('collapsed');
        mainContent.classList.remove('sidebar-collapsed');
        sidebarOpenButton.classList.remove('active');
    }

    function switchAuthTab(tab) {
        if (tab === 'login') {
            loginTab.classList.add('active');
            registerTab.classList.remove('active');
            loginForm.style.display = 'flex';
            registerForm.style.display = 'none';
        } else {
            loginTab.classList.remove('active');
            registerTab.classList.add('active');
            loginForm.style.display = 'none';
            registerForm.style.display = 'flex';
        }
    }

    function handleLoginSubmit(event) {
        event.preventDefault();
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value.trim();
        if (!email || !password) {
            alert('Please fill in login details.');
            return;
        }
        localStorage.setItem('leaveRightLoggedIn', 'true');
        authScreen.style.display = 'none';
        mainContent.style.display = 'block';
        sidebar.classList.remove('collapsed');
        sidebarOpenButton.classList.remove('active');
    }

    function handleRegisterSubmit(event) {
        event.preventDefault();
        const email = document.getElementById('register-email').value.trim();
        const password = document.getElementById('register-password').value.trim();
        if (!email || !password) {
            alert('Please fill in registration details.');
            return;
        }
        localStorage.setItem('leaveRightEmail', email);
        localStorage.setItem('leaveRightPassword', password);
        localStorage.setItem('leaveRightLoggedIn', 'true');
        authScreen.style.display = 'none';
        mainContent.style.display = 'block';
        sidebar.classList.remove('collapsed');
        sidebarOpenButton.classList.remove('active');
    }

    function handleLogout() {
        localStorage.removeItem('leaveRightLoggedIn');
        authScreen.style.display = 'flex';
        mainContent.style.display = 'none';
        sidebar.classList.add('collapsed');
        sidebarOpenButton.classList.add('active');
    }

    function toggleSidebar() {
        sidebar.classList.toggle('collapsed');
        mainContent.classList.toggle('sidebar-collapsed');
        if (sidebar.classList.contains('collapsed')) {
            sidebarOpenButton.classList.add('active');
        } else {
            sidebarOpenButton.classList.remove('active');
        }
    }

    function handleNavClick(e) {
        e.preventDefault();
        const page = this.getAttribute('data-page');
        switchPage(page);
    }

    function switchPage(page) {
        if (page === 'docs') {
            openDocsModal();
            return;
        }

        currentPage = page;
        pages.forEach(p => p.style.display = 'none');
        const targetPage = document.getElementById(`${page}-page`);
        if (targetPage) {
            targetPage.style.display = 'block';
        }

        navLinks.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`a[data-page="${page}"]`);
        if (activeLink) activeLink.classList.add('active');

        if (page === 'history') {
            updateHistoryDisplay();
        }
    }

    function openDocsModal() {
        docsModal.style.display = 'block';
    }

    function closeDocsModal() {
        docsModal.style.display = 'none';
    }

    function handleOutsideClick(e) {
        if (e.target === docsModal) {
            closeDocsModal();
        }
    }

    function handleThemeChange() {
        const theme = this.value;
        document.body.className = theme === 'light' ? 'light-theme' : '';
        localStorage.setItem('theme', theme);
    }

    function handleLanguageChange() {
        const lang = this.value;
        setLanguage(lang);
        localStorage.setItem('language', lang);
    }

    function setLanguage(lang) {
        currentLanguage = lang;
        languageSelect.value = lang;
        document.documentElement.lang = lang;

        // Update all text elements
        document.querySelectorAll('[data-translate]').forEach(el => {
            const key = el.getAttribute('data-translate');
            const translated = translations[lang][key] || translations['en'][key] || key;
            el.textContent = translated;
        });

        // Update placeholders and values
        document.getElementById('distance').placeholder = translations[lang]['Distance (km)'].split(' ')[0] || 'Distance';
        document.getElementById('stopover-distance').placeholder = translations[lang]['Stopover Distance (km)'].split(' ')[0] || 'Stopover';

        // Update select options
        updateSelectOptions('transport', ['Walking', 'Driving', 'Public Transport']);
        updateSelectOptions('buffer', ['Easy (+5 min)', 'Medium (+10 min)', 'Hard (+20 min)']);
        updateSelectOptions('stopover-transport', ['Walking', 'Driving', 'Public Transport']);
        updateSelectOptions('theme', ['Dark', 'Light']);
        updateSelectOptions('language', ['English', 'Русский', 'Chinese', 'Spanish', 'French']);

        // Update radio buttons
        document.querySelectorAll('input[name="walking-speed"]').forEach((radio, index) => {
            const labels = ['Slow (3 km/h)', 'Fast (6 km/h)'];
            const translated = translations[lang][labels[index]] || translations['en'][labels[index]] || labels[index];
            radio.parentElement.lastChild.textContent = translated;
        });

        // Update gauge text
        const currentBuffer = gaugeText.textContent.split(' ')[1] || '100%';
        gaugeText.textContent = (translations[lang]['Buffer:'] || translations['en']['Buffer:'] || 'Buffer:') + ' ' + currentBuffer;
    }

    function updateSelectOptions(selectId, keys) {
        const select = document.getElementById(selectId);
        select.querySelectorAll('option').forEach((option, index) => {
            if (keys[index]) {
                option.textContent = translations[currentLanguage][keys[index]] || translations['en'][keys[index]] || option.textContent;
            }
        });
    }
});