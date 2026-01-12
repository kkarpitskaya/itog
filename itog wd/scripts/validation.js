// Модуль для валидации форм
export const FormValidator = (function() {
    const validationRules = {
        title: {
            validate: (value) => value.trim().length > 0,
            message: 'Название рецепта обязательно для заполнения'
        },
        author: {
            validate: (value) => value.trim().length > 0,
            message: 'Имя автора обязательно для заполнения'
        },
        category: {
            validate: (value) => value.trim().length > 0,
            message: 'Выберите категорию рецепта'
        },
        time: {
            validate: (value) => !isNaN(value) && parseInt(value) > 0,
            message: 'Укажите время приготовления'
        },
        description: {
            validate: (value) => value.trim().length > 0,
            message: 'Описание обязательно для заполнения'
        },
        content: {
            validate: (value) => value.trim().length > 0,
            message: 'Рецепт не может быть пустым'
        }
    };
    
    function validateForm() {
        const title = document.getElementById('recipe-title').value;
        const author = document.getElementById('recipe-author').value;
        const category = document.getElementById('recipe-category').value;
        const time = document.getElementById('recipe-time').value;
        const description = document.getElementById('recipe-description').value;
        const content = document.getElementById('recipe-content').value;
        
        let isValid = true;
        
        // Проверка каждого поля
        if (!validationRules.title.validate(title)) {
            showError('title-error', validationRules.title.message);
            isValid = false;
        } else {
            hideError('title-error');
        }
        
        if (!validationRules.author.validate(author)) {
            showError('author-error', validationRules.author.message);
            isValid = false;
        } else {
            hideError('author-error');
        }
        
        if (!validationRules.category.validate(category)) {
            showError('category-error', validationRules.category.message);
            isValid = false;
        } else {
            hideError('category-error');
        }
        
        if (!validationRules.time.validate(time)) {
            showError('time-error', validationRules.time.message);
            isValid = false;
        } else {
            hideError('time-error');
        }
        
        if (!validationRules.description.validate(description)) {
            showError('description-error', validationRules.description.message);
            isValid = false;
        } else {
            hideError('description-error');
        }
        
        if (!validationRules.content.validate(content)) {
            showError('content-error', validationRules.content.message);
            isValid = false;
        } else {
            hideError('content-error');
        }
        
        return isValid;
    }
    
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        
        // Добавить класс ошибки к полю ввода
        const inputId = elementId.replace('-error', '');
        const inputElement = document.getElementById(inputId);
        if (inputElement) {
            inputElement.style.borderColor = '#dc3545';
        }
    }
    
    function hideError(elementId) {
        const errorElement = document.getElementById(elementId);
        errorElement.style.display = 'none';
        
        // Убрать класс ошибки с поля ввода
        const inputId = elementId.replace('-error', '');
        const inputElement = document.getElementById(inputId);
        if (inputElement) {
            inputElement.style.borderColor = '';
        }
    }
    
    function clearErrors() {
        Object.keys(validationRules).forEach(field => {
            const errorId = `${field}-error`;
            hideError(errorId);
        });
    }
    
    return {
        validateForm,
        clearErrors
    };
})();