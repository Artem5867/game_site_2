window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    header.style.background = window.scrollY > 50 ? '#000' : 'rgba(0,0,0,0.8)';
});

console.log("Сайт ГЕЙмерские приколы загружен!");

function showTab(tabName) {
    // Скрываем все вкладки
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.style.display = 'none';
    });
    
    // Показываем нужную
    document.getElementById(tabName + '-section').style.display = 'block';
    
    // Обновляем активную ссылку в меню
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    event.currentTarget.classList.add('active');
}
// Основная функция переключения разделов (обнови её)
function showTab(tabId) {
    // Прячем все секции
    document.getElementById('main-section').style.display = 'none'; // проверь, так ли называется главная
    document.getElementById('board-section').style.display = 'none';
    document.getElementById('library-section').style.display = 'none';

    // Показываем нужную
    document.getElementById(tabId + '-section').style.display = 'block';
    
    // Снимаем активный класс со всех ссылок в хедере и добавляем нужной (опционально)
}

// Функция для фильтров внутри библиотеки
function filterLib(category) {
    // Убираем активный класс у кнопок
    document.querySelectorAll('.lib-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Скрываем все карточки и показываем нужные
    const items = document.querySelectorAll('.board-item'); // можно уточнить селектор
    
    document.querySelectorAll('.money-item, .horror-item, .other-item').forEach(item => {
        item.style.display = 'none';
        if (item.classList.contains(category + '-item')) {
            item.style.display = 'block';
        }
    });
}

// Переключение вкладок
function showTab(tabName) {
    // Скрываем все вкладки
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => {
        tab.style.display = 'none';
    });
    
    // Показываем выбранную вкладку
    const activeTab = document.getElementById(tabName + '-section');
    if (activeTab) {
        activeTab.style.display = 'block';
    }
    
    // Обновляем активный класс в навигации
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // Добавляем активный класс текущей ссылке
    event.target.classList.add('active');
}

// При загрузке страницы показываем главную вкладку
document.addEventListener('DOMContentLoaded', function() {
    showTab('main');
});

  const header = document.querySelector('.header');
    if (header) {
        const timeElement = document.createElement('div');
        timeElement.className = 'terminal-time';
        timeElement.style.cssText = `
            font-family: 'Fira Code', monospace;
            font-size: 0.8rem;
            color: #8899bb;
            margin-top: 5px;
            letter-spacing: 2px;
        `;
        
        function updateTime() {
            const now = new Date();
            const formatted = now.toLocaleTimeString('ru-RU', { 
                hour12: false, 
                hour: '2-digit', 
                minute: '2-digit', 
                second: '2-digit' 
            });
            timeElement.textContent = `[${formatted} UTC+3]`;
        }
        
        updateTime();
        setInterval(updateTime, 1000);
        header.appendChild(timeElement);
    }

    
function updateTime() {
    const timeElement = document.getElementById('liveTime');
    if (!timeElement) return;

    const now = new Date();
    
    // Формат ЧЧ:ММ:СС (24 часа)
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    
    timeElement.textContent = `${hours}:${minutes}:${seconds} MSK`;
}

// Запускаем сразу
updateTime();
// Обновляем каждую секунду
setInterval(updateTime, 1000);

const modal = document.getElementById("donateModal");
const btn = document.getElementById("openDonate");
const span = document.getElementsByClassName("close-button")[0];

// Открыть окно при клике на кнопку
btn.onclick = function() {
    modal.style.display = "block";
}

// Закрыть при клике на крестик
span.onclick = function() {
    modal.style.display = "none";
}

// Закрыть, если кликнули просто по темному фону вокруг окна
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

function filterLib(category) {
    // 1. Меняем активную кнопку
    document.querySelectorAll('.lib-btn').forEach(btn => btn.classList.remove('active'));
    event.currentTarget.classList.add('active');

    // 2. Прячем вообще все карточки в библиотеке
    const allItems = document.querySelectorAll('.money-item, .horror-item, .other-item');
    allItems.forEach(item => item.style.display = 'none');

    // 3. Показываем только те, что относятся к выбранной категории
    const selectedItems = document.querySelectorAll('.' + category + '-item');
    selectedItems.forEach(item => {
        item.style.display = 'block';
    });
}
