// Модуль для управления состояниями приложения
export const AppState = (function() {
    let currentPage = 'home';
    let recipes = JSON.parse(localStorage.getItem('recipes')) || [];
    let editingRecipeId = null;
    let deletingRecipeId = null;
    
    // Инициализация начальных данных, если они пустые
    if (recipes.length === 0) {
        recipes = [
            {
                id: 1,
                title: "Паста Карбонара",
                author: "Мария Иванова",
                category: "Ужин",
                time: 30,
                description: "Классический итальянский рецепт с беконом и сыром",
                content: "Ингредиенты:\n- Спагетти - 400г\n- Бекон или панчетта - 150г\n- Яйца - 3 шт\n- Тертый сыр пармезан - 100г\n- Соль, черный перец по вкусу\n\nПриготовление:\n1. Отварите спагетти в подсоленной воде согласно инструкции на упаковке.\n2. Обжарьте бекон на сковороде до хрустящей корочки.\n3. В миске взбейте яйца с тертым пармезаном и черным перцем.\n4. Слейте воду со спагетти, оставив немного воды от варки.\n5. Смешайте горячие спагетти с беконом, затем добавьте яичную смесь, быстро перемешивая.\n6. Подавайте сразу, посыпав дополнительным пармезаном и перцем.",
                createdAt: new Date('2025-05-15').toISOString()
            },
            {
                id: 2,
                title: "Тирамису",
                author: "Анна Петрова",
                category: "Десерт",
                time: 60,
                description: "Итальянский десерт с кофе и сыром маскарпоне",
                content: "Ингредиенты:\n- Сыр маскарпоне - 500г\n- Яйца - 4 шт\n- Сахар - 100г\n- Печенье Савоярди - 300г\n- Кофе эспрессо - 300 мл\n- Какао-порошок - для посыпки\n\nПриготовление:\n1. Приготовьте крепкий кофе и остудите его.\n2. Отделите желтки от белков. Желтки взбейте с сахаром до светлой пены.\n3. Добавьте маскарпоне к желткам и аккуратно перемешайте.\n4. Белки взбейте до устойчивых пиков и аккуратно вмешайте в сырную массу.\n5. Быстро обмакивайте печенье в кофе и выкладывайте в форму.\n6. Чередуйте слои печенья и крема, заканчивая кремом.\n7. Уберите в холодильник на 4-6 часов, перед подачей посыпьте какао.",
                createdAt: new Date('2025-06-22').toISOString()
            }
        ];
        saveRecipes();
    }
    
    function saveRecipes() {
        localStorage.setItem('recipes', JSON.stringify(recipes));
    }
    
    function getRecipes() {
        return recipes;
    }
    
    function getRecipeById(id) {
        return recipes.find(recipe => recipe.id === id);
    }
    
    function addRecipe(recipe) {
        const newId = recipes.length > 0 ? Math.max(...recipes.map(r => r.id)) + 1 : 1;
        const newRecipe = {
            ...recipe,
            id: newId,
            createdAt: new Date().toISOString()
        };
        recipes.push(newRecipe);
        saveRecipes();
        return newRecipe;
    }
    
    function updateRecipe(id, updatedRecipe) {
        const index = recipes.findIndex(recipe => recipe.id === id);
        if (index !== -1) {
            recipes[index] = { ...recipes[index], ...updatedRecipe };
            saveRecipes();
            return true;
        }
        return false;
    }
    
    function deleteRecipe(id) {
        const index = recipes.findIndex(recipe => recipe.id === id);
        if (index !== -1) {
            recipes.splice(index, 1);
            saveRecipes();
            return true;
        }
        return false;
    }
    
    function setCurrentPage(page) {
        currentPage = page;
    }
    
    function getCurrentPage() {
        return currentPage;
    }
    
    function setEditingRecipeId(id) {
        editingRecipeId = id;
    }
    
    function getEditingRecipeId() {
        return editingRecipeId;
    }
    
    function setDeletingRecipeId(id) {
        deletingRecipeId = id;
    }
    
    function getDeletingRecipeId() {
        return deletingRecipeId;
    }
    
    return {
        getRecipes,
        getRecipeById,
        addRecipe,
        updateRecipe,
        deleteRecipe,
        setCurrentPage,
        getCurrentPage,
        setEditingRecipeId,
        getEditingRecipeId,
        setDeletingRecipeId,
        getDeletingRecipeId
    };
})();
