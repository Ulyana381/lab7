// Переключение экранов
function showScreen(screenName) {
    // Скрываем все экраны
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Показываем нужный экран
    if (screenName === 'main') {
        document.getElementById('mainScreen').classList.add('active');
        // Обновляем активную кнопку в навигации
        document.querySelectorAll('.nav-btn').forEach((btn, index) => {
            if (index === 0) btn.classList.add('active');
            else btn.classList.remove('active');
        });
    } else {
        document.getElementById('settingsScreen').classList.add('active');
        document.querySelectorAll('.nav-btn').forEach((btn, index) => {
            if (index === 1) btn.classList.add('active');
            else btn.classList.remove('active');
        });
    }
}

// Навигация
function openMenu() {
    alert('Меню открыто');
}

function goBack() {
    showScreen('main');
}

// Счетчик
let count = 0;

function increment() {
    count++;
    document.getElementById('counter').textContent = count;
}

function decrement() {
    if (count > 0) {
        count--;
        document.getElementById('counter').textContent = count;
    }
}

// Todo список
function addTodo() {
    const input = document.getElementById('todoInput');
    const text = input.value.trim();
    
    if (text) {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${text}</span>
            <button onclick="this.parentElement.remove()">Удалить</button>
        `;
        
        document.getElementById('todoList').appendChild(li);
        input.value = '';
    }
}

// Темная тема
function toggleTheme() {
    const isDarkMode = document.getElementById('darkMode').checked;
    
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
}

// PWA установка
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    document.getElementById('installBtn').style.display = 'block';
});

function installPWA() {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                console.log('Пользователь установил приложение');
            }
            deferredPrompt = null;
            document.getElementById('installBtn').style.display = 'none';
        });
    }
}

// Проверяем, установлено ли приложение
window.addEventListener('appinstalled', () => {
    console.log('Приложение установлено');
    document.getElementById('installBtn').style.display = 'none';
});

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    // Добавляем начальные задачи
    const todos = ['Покормить кота', 'Сделать уроки', 'Позвонить маме'];
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${todo}</span>
            <button onclick="this.parentElement.remove()">Удалить</button>
        `;
        document.getElementById('todoList').appendChild(li);
    });
    
    // Скрываем кнопку установки, если PWA не поддерживается
    if (!deferredPrompt) {
        document.getElementById('installBtn').style.display = 'none';
    }
});