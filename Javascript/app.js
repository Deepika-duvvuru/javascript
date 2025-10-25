// app.js

const searchBtn = document.getElementById('searchBtn');
const randomBtn = document.getElementById('randomBtn');
const searchInput = document.getElementById('searchInput');
const mealsContainer = document.getElementById('meals');

// Fetch meals by search
async function searchMeals(query) {
  const response = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=${query}');
  const data = await response.json();
  return data.meals;
}

// Display meals
function displayMeals(meals) {
  mealsContainer.innerHTML = '';

  if (!meals) {
    mealsContainer.innerHTML = <p>No meals found. Try another search.</p>;
    return;
  }

  meals.forEach(meal => {
    const mealDiv = document.createElement('div');
    mealDiv.classList.add('meal');
    mealDiv.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
      <h3>${meal.strMeal}</h3>
      <p><strong>Category:</strong> ${meal.strCategory}</p>
      <button onclick="showMealDetails(${meal.idMeal})">View Details</button>
    `;
    mealsContainer.appendChild(mealDiv);
  });
}

// Show meal details
async function showMealDetails(id) {
  const response = await fetch('https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}');
  const data = await response.json();
  const meal = data.meals[0];

  alert(`
    Name: ${meal.strMeal}
    Category: ${meal.strCategory}
    Area: ${meal.strArea}
    Instructions: ${meal.strInstructions.slice(0, 150)}...
  `);
}

// Search button event
searchBtn.addEventListener('click', async () => {
  const query = searchInput.value.trim();
  if (query) {
    const meals = await searchMeals(query);
    displayMeals(meals);
  }
});

// Random meal
randomBtn.addEventListener('click', async () => {
  const response = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
  const data = await response.json();
  displayMeals(data.meals);
});