import { AppState } from './state.js';

// Модуль для управления отображением страниц
export const PageManager = (function() {
    function showPage(pageId) {
        // Скрыть все страницы
        document.querySelectorAll('.page').forEach(page => {
            page.style.display = 'none';
        });
        
        // Показать нужную страницу
        const pageElement = document.getElementById(`${pageId}-page`);
        if (pageElement) {
            pageElement.style.display = 'block';
        }
        
        // Обновить активную ссылку в навигации
        document.querySelectorAll('.nav-links a').forEach(link => {
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        
        // Обновить состояние приложения
        AppState.setCurrentPage(pageId);
        
        // Выполнить действия для конкретной страницы
        switch(pageId) {
            case 'home':
                renderRecipesList();
                break;
            case 'create':
                setupCreatePage();
                break;
            case 'detail':
                const recipeId = AppState.getEditingRecipeId() || 
                                (window.location.hash ? parseInt(window.location.hash.substring(1)) : null);
                if (recipeId) {
                    renderRecipeDetail(recipeId);
                }
                break;
        }
    }
    
    function renderRecipesList() {
        const recipes = AppState.getRecipes();
        const container = document.getElementById('recipes-container');
        const emptyState = document.getElementById('empty-state');
        
        if (recipes.length === 0) {
            container.innerHTML = '';
            emptyState.style.display = 'block';
            return;
        }
        
        emptyState.style.display = 'none';
        
        container.innerHTML = recipes.map(recipe => `
            <div class="recipe-card" data-id="${recipe.id}">
                <div class="recipe-image">
                    <i class="fas fa-${getCategoryIcon(recipe.category)}"></i>
                </div>
                <div class="recipe-content">
                    <h3 class="recipe-title">${recipe.title}</h3>
                    <div class="recipe-meta">
                        <span><i class="far fa-clock"></i> ${recipe.time} мин</span>
                        <span><i class="fas fa-user"></i> ${recipe.author}</span>
                    </div>
                    <p class="recipe-description">${recipe.description}</p>
                    <div class="recipe-actions">
                        <button class="btn btn-primary view-recipe" data-id="${recipe.id}">
                            <i class="fas fa-eye"></i> Просмотр
                        </button>
                        <button class="btn btn-secondary edit-recipe" data-id="${recipe.id}">
                            <i class="fas fa-edit"></i> Редактировать
                        </button>
                        <button class="btn btn-danger delete-recipe" data-id="${recipe.id}">
                            <i class="fas fa-trash"></i> Удалить
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    function getCategoryIcon(category) {
        const icons = {
            'Завтрак': 'coffee',
            'Обед': 'utensils',
            'Ужин': 'moon',
            'Десерт': 'ice-cream',
            'Выпечка': 'bread-slice',
            'Напитки': 'glass-whiskey'
        };
        return icons[category] || 'utensils';
    }
    
    function renderRecipeDetail(id) {
        const recipe = AppState.getRecipeById(parseInt(id));
        if (!recipe) {
            showPage('home');
            return;
        }
        
        const container = document.getElementById('recipe-detail');
        container.innerHTML = `
            <div class="recipe-detail-image">
                <i class="fas fa-${getCategoryIcon(recipe.category)}"></i>
            </div>
            <div class="recipe-detail-content">
                <h2>${recipe.title}</h2>
                <div class="recipe-detail-meta">
                    <div>
                        <span><i class="fas fa-user"></i> ${recipe.author}</span> | 
                        <span><i class="fas fa-tag"></i> ${recipe.category}</span> | 
                        <span><i class="far fa-clock"></i> ${recipe.time} минут</span>
                    </div>
                    <div>
                        <span><i class="far fa-calendar"></i> ${new Date(recipe.createdAt).toLocaleDateString('ru-RU')}</span>
                    </div>
                </div>
                <p class="recipe-description">${recipe.description}</p>
                <div class="recipe-detail-body">
                    ${recipe.content.replace(/\n/g, '<br>')}
                </div>
                <div class="recipe-detail-actions">
                    <button class="btn btn-primary edit-recipe" data-id="${recipe.id}">
                        <i class="fas fa-edit"></i> Редактировать
                    </button>
                    <button class="btn btn-danger delete-recipe" data-id="${recipe.id}">
                        <i class="fas fa-trash"></i> Удалить
                    </button>
                    <button class="btn btn-outline" data-page="home">
                        <i class="fas fa-arrow-left"></i> Назад к рецептам
                    </button>
                </div>
            </div>
        `;
    }
    
    function setupCreatePage() {
        const editingRecipeId = AppState.getEditingRecipeId();
        const formTitle = document.getElementById('form-title');
        const recipeForm = document.getElementById('recipe-form');
        const recipeId = document.getElementById('recipe-id');
        const titleInput = document.getElementById('recipe-title');
        const authorInput = document.getElementById('recipe-author');
        const categoryInput = document.getElementById('recipe-category');
        const timeInput = document.getElementById('recipe-time');
        const descriptionInput = document.getElementById('recipe-description');
        const contentInput = document.getElementById('recipe-content');
        
        // Если редактируем существующий рецепт
        if (editingRecipeId) {
            const recipe = AppState.getRecipeById(editingRecipeId);
            if (recipe) {
                formTitle.textContent = 'Редактировать рецепт';
                recipeId.value = recipe.id;
                titleInput.value = recipe.title;
                authorInput.value = recipe.author;
                categoryInput.value = recipe.category;
                timeInput.value = recipe.time;
                descriptionInput.value = recipe.description;
                contentInput.value = recipe.content;
                
                // Обновить превью
                updatePreview();
            }
        } else {
            formTitle.textContent = 'Добавить новый рецепт';
            recipeForm.reset();
            recipeId.value = '';
            updatePreview();
        }
        
        // Сбросить состояние редактирования
        AppState.setEditingRecipeId(null);
    }
    
    function updatePreview() {
        const title = document.getElementById('recipe-title').value;
        const author = document.getElementById('recipe-author').value;
        const category = document.getElementById('recipe-category').value;
        const time = document.getElementById('recipe-time').value;
        const description = document.getElementById('recipe-description').value;
        const content = document.getElementById('recipe-content').value;
        
        const previewContent = document.getElementById('preview-content');
        
        if (!title && !author && !category) {
            previewContent.innerHTML = '<p>Заполните форму, чтобы увидеть предпросмотр рецепта</p>';
            return;
        }
        
        previewContent.innerHTML = `
            <h3 class="preview-recipe-title">${title || 'Название рецепта'}</h3>
            <div class="preview-recipe-meta">
                ${author ? `<span><i class="fas fa-user"></i> ${author}</span>` : ''}
                ${category ? `<span><i class="fas fa-tag"></i> ${category}</span>` : ''}
                ${time ? `<span><i class="far fa-clock"></i> ${time} минут</span>` : ''}
            </div>
            ${description ? `<p><strong>Описание:</strong> ${description}</p>` : ''}
            <div class="preview-recipe-content">
                ${content ? content.replace(/\n/g, '<br>') : '<em>Текст рецепта появится здесь</em>'}
            </div>
        `;
    }
    
    function showDeleteModal(recipeId) {
        AppState.setDeletingRecipeId(recipeId);
        document.getElementById('delete-modal').style.display = 'flex';
    }
    
    function hideDeleteModal() {
        document.getElementById('delete-modal').style.display = 'none';
        AppState.setDeletingRecipeId(null);
    }
    
    return {
        showPage,
        renderRecipesList,
        renderRecipeDetail,
        setupCreatePage,
        updatePreview,
        showDeleteModal,
        hideDeleteModal,
        getCategoryIcon
    };
})();