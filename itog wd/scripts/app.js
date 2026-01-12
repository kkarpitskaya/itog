// Главный модуль приложения
import { AppState } from './state.js';
import { PageManager } from './ui.js';
import { FormValidator } from './validation.js';

// Инициализация приложения
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    // Инициализация страницы
    PageManager.showPage('home');
    
    // Настройка обработчиков событий
    setupEventListeners();
}

function setupEventListeners() {
    // Навигация
    document.querySelectorAll('[data-page]').forEach(element => {
        element.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            PageManager.showPage(page);
        });
    });
    
    // Мобильное меню
    document.getElementById('mobileMenuBtn').addEventListener('click', function() {
        document.querySelector('.nav-links').classList.toggle('active');
    });
    
    // Превью в реальном времени
    const formInputs = document.querySelectorAll('#recipe-form input, #recipe-form select, #recipe-form textarea');
    formInputs.forEach(input => {
        input.addEventListener('input', () => {
            PageManager.updatePreview();
        });
    });
    
    // Отправка формы рецепта
    document.getElementById('recipe-form').addEventListener('submit', function(e) {
        e.preventDefault();
        handleFormSubmit();
    });
    
    // Делегирование событий для динамических элементов
    document.addEventListener('click', function(e) {
        // Просмотр рецепта
        if (e.target.classList.contains('view-recipe') || e.target.closest('.view-recipe')) {
            const button = e.target.classList.contains('view-recipe') ? e.target : e.target.closest('.view-recipe');
            const recipeId = button.getAttribute('data-id');
            showRecipeDetail(recipeId);
        }
        
        // Редактирование рецепта
        if (e.target.classList.contains('edit-recipe') || e.target.closest('.edit-recipe')) {
            const button = e.target.classList.contains('edit-recipe') ? e.target : e.target.closest('.edit-recipe');
            const recipeId = button.getAttribute('data-id');
            editRecipe(recipeId);
        }
        
        // Удаление рецепта
        if (e.target.classList.contains('delete-recipe') || e.target.closest('.delete-recipe')) {
            const button = e.target.classList.contains('delete-recipe') ? e.target : e.target.closest('.delete-recipe');
            const recipeId = button.getAttribute('data-id');
            PageManager.showDeleteModal(parseInt(recipeId));
        }
    });
    
    // Модальное окно удаления
    document.getElementById('close-modal').addEventListener('click', () => {
        PageManager.hideDeleteModal();
    });
    
    document.getElementById('cancel-delete').addEventListener('click', () => {
        PageManager.hideDeleteModal();
    });
    
    document.getElementById('confirm-delete').addEventListener('click', () => {
        const recipeId = AppState.getDeletingRecipeId();
        if (recipeId) {
            AppState.deleteRecipe(recipeId);
            PageManager.hideDeleteModal();
            PageManager.showPage('home');
            showNotification('Рецепт успешно удален', 'success');
        }
    });
    
    // Закрытие модального окна при клике вне его
    document.getElementById('delete-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            PageManager.hideDeleteModal();
        }
    });
}

function handleFormSubmit() {
    // Валидация формы
    if (!FormValidator.validateForm()) {
        showNotification('Пожалуйста, заполните все обязательные поля правильно', 'error');
        return;
    }
    
    // Сбор данных формы
    const recipeData = {
        title: document.getElementById('recipe-title').value.trim(),
        author: document.getElementById('recipe-author').value.trim(),
        category: document.getElementById('recipe-category').value,
        time: parseInt(document.getElementById('recipe-time').value),
        description: document.getElementById('recipe-description').value.trim(),
        content: document.getElementById('recipe-content').value.trim()
    };
    
    const recipeId = document.getElementById('recipe-id').value;
    
    // Сохранение рецепта
    if (recipeId) {
        // Редактирование существующего рецепта
        AppState.updateRecipe(parseInt(recipeId), recipeData);
        showNotification('Рецепт успешно обновлен', 'success');
    } else {
        // Создание нового рецепта
        AppState.addRecipe(recipeData);
        showNotification('Рецепт успешно добавлен', 'success');
    }
    
    // Переход на главную страницу
    PageManager.showPage('home');
}

function showRecipeDetail(recipeId) {
    AppState.setEditingRecipeId(parseInt(recipeId));
    PageManager.showPage('detail');
}

function editRecipe(recipeId) {
    AppState.setEditingRecipeId(parseInt(recipeId));
    PageManager.showPage('create');
}

function showNotification(message, type) {
    // Создание уведомления
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: var(--radius);
        background-color: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        font-weight: 500;
        z-index: 3000;
        box-shadow: var(--shadow);
        animation: slideIn 0.3s ease;
    `;
    
    // Добавление стилей для анимации
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Удаление уведомления через 3 секунды
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}