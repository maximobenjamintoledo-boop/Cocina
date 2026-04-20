const recipes = [
    {
        id: 1,
        title: "Asado Argentino",
        category: "carnes",
        videoUrl: "https://www.youtube.com/watch?v=F0f-H1g1gRw",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        basePeople: 2,
        ingredients: [
            { name: "Tira de asado (kg)", amount: 1 },
            { name: "Chorizo", amount: 2 },
            { name: "Morcilla", amount: 2 },
            { name: "Sal gruesa (g)", amount: 50 },
            { name: "Carbón (kg)", amount: 3 }
        ]
    },
    {
        id: 2,
        title: "Flan Casero con Dulce de Leche",
        category: "postres",
        videoUrl: "https://www.youtube.com/watch?v=kYJ_11p02Gk",
        image: "https://images.unsplash.com/photo-1605807646983-377bc5a7644e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        basePeople: 4,
        ingredients: [
            { name: "Huevos", amount: 6 },
            { name: "Leche (ml)", amount: 1000 },
            { name: "Azúcar (g)", amount: 200 },
            { name: "Dulce de Leche (g)", amount: 200 },
            { name: "Esencia de vainilla (cucharadas)", amount: 1 }
        ]
    },
    {
        id: 3,
        title: "Fideos con Tuco",
        category: "pastas",
        videoUrl: "https://www.youtube.com/watch?v=GkXw3K1fJvw",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        basePeople: 2,
        ingredients: [
            { name: "Fideos (g)", amount: 250 },
            { name: "Carne picada (g)", amount: 200 },
            { name: "Puré de tomate (ml)", amount: 250 },
            { name: "Cebolla", amount: 1 },
            { name: "Ajo (dientes)", amount: 2 }
        ]
    },
    {
        id: 4,
        title: "Ensalada César",
        category: "ensaladas",
        videoUrl: "https://www.youtube.com/watch?v=A2wB5T49YF8",
        image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        basePeople: 1,
        ingredients: [
            { name: "Lechuga Romana (planta)", amount: 1 },
            { name: "Pechuga de pollo (g)", amount: 150 },
            { name: "Crutones (g)", amount: 50 },
            { name: "Aderezo César (ml)", amount: 30 },
            { name: "Queso Parmesano rallado (g)", amount: 20 }
        ]
    }
];

const container = document.getElementById('recipes-container');
const categoryItems = document.querySelectorAll('.categories li');
const searchInput = document.getElementById('search-input');

// Modal Elements
const modal = document.getElementById('calculator-modal');
const closeBtn = document.querySelector('.close-btn');
const peopleCountInput = document.getElementById('people-count');
const modalTitle = document.getElementById('modal-title');
const modalIngredients = document.getElementById('modal-ingredients');

let activeRecipe = null;

// Render Recipes function
function renderRecipes(filterCategory = 'todos', searchTerm = '') {
    container.innerHTML = '';
    
    let filteredRecipes = recipes.filter(recipe => {
        const matchCategory = filterCategory === 'todos' || recipe.category === filterCategory;
        const matchSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase());
        return matchCategory && matchSearch;
    });

    if (filteredRecipes.length === 0) {
        container.innerHTML = '<p>No se encontraron recetas.</p>';
        return;
    }

    filteredRecipes.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}" class="card-img">
            <div class="card-body">
                <span class="badge">${recipe.category}</span>
                <h3 class="card-title">${recipe.title}</h3>
                <div class="card-actions">
                    <a href="${recipe.videoUrl}" target="_blank" class="btn-video">▶️ Ver Video</a>
                    <button class="btn-calc" data-id="${recipe.id}">🧮 Calcular</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });

    // Add event listeners to new calculate buttons
    document.querySelectorAll('.btn-calc').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const recipeId = parseInt(e.target.getAttribute('data-id'));
            openCalculator(recipeId);
        });
    });
}

// Category filter
categoryItems.forEach(item => {
    item.addEventListener('click', () => {
        categoryItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        const category = item.getAttribute('data-category');
        renderRecipes(category, searchInput.value);
    });
});

// Search filter
searchInput.addEventListener('input', (e) => {
    const activeCategory = document.querySelector('.categories li.active').getAttribute('data-category');
    renderRecipes(activeCategory, e.target.value);
});

// Calculator Logic
function openCalculator(recipeId) {
    activeRecipe = recipes.find(r => r.id === recipeId);
    if (!activeRecipe) return;

    modalTitle.textContent = `Calculadora: ${activeRecipe.title}`;
    peopleCountInput.value = activeRecipe.basePeople;
    
    updateIngredientsList();
    modal.classList.remove('hidden');
}

function updateIngredientsList() {
    const people = parseInt(peopleCountInput.value) || 1;
    modalIngredients.innerHTML = '';

    activeRecipe.ingredients.forEach(ing => {
        // Calculate amount per person, then multiply by new people count
        const amountPerPerson = ing.amount / activeRecipe.basePeople;
        let totalAmount = amountPerPerson * people;
        
        // Format to max 2 decimal places if necessary
        totalAmount = Math.round(totalAmount * 100) / 100;

        const li = document.createElement('li');
        li.innerHTML = `<span>${ing.name}</span> <strong>${totalAmount}</strong>`;
        modalIngredients.appendChild(li);
    });
}

peopleCountInput.addEventListener('input', () => {
    if (activeRecipe) {
        updateIngredientsList();
    }
});

// Close modal
closeBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.add('hidden');
    }
});

// Initial Render
renderRecipes();
