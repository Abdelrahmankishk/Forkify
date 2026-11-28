const RecipesAlert = document.getElementById("alertSection");
const recipesSection = document.getElementById("recipesSection");
const recipesGrid = document.getElementById("recipesGrid");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const searchForm = document.getElementById("searchForm");
const todoRegex = /\S/;
const todoError = document.getElementById("searchValidation");
const recipeDetail = document.getElementById("recipeModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const recipebox = document.getElementById("recipeDetails");
const recipeError = document.getElementById("recipeError");
const modalOverlay = document.getElementById("modalOverlay");
const loadingSpinner = document.getElementById("loadingSpinner");

getRecipes();

searchBtn.addEventListener("click", function () {
  if (validateTodoInput()) {
    getRecipes(searchInput.value);
  }
});

// disable search form default behavior
searchForm.addEventListener("submit", function (e) {
  e.preventDefault();
});

async function getRecipes(search = "pizza") {
  try {
    loadingSpinner.classList.remove("hidden");
    let response = await fetch(
      `https://forkify-api.jonas.io/api/v2/recipes?search=${search}&key=0ab7a5b5-e3b5-4f74-a843-bde4916403eb`,
    );
    let data = await response.json();
    if (data.results === 0) {
      throw exception;
    }
    recipesSection.classList.remove("hidden");
    RecipesAlert.classList.add("hidden");

    displayRecipes(data.data.recipes);
    loadingSpinner.classList.add("hidden");
  } catch (e) {
    recipesSection.classList.add("hidden");
    RecipesAlert.classList.remove("hidden");
    loadingSpinner.classList.add("hidden");
  }
}

function displayRecipes(recipes) {
  let box = "";
  for (let i = 0; i < recipes.length; i++) {
    box += `
    <article  class="recipe-card cursor-pointer relative flex flex-col pt-16">
            <div class="recipe-plate absolute left-1/2 top-0 z-10 size-36 -translate-x-1/2 rounded-full bg-claret p-1.5 shadow-2xl shadow-black/60 ring-4 ring-espresso">
              <img
                src="${recipes[i].image_url}"
                alt="Double Crust Stuffed Pizza"
                class="size-full rounded-full bg-garnet object-cover"
              >
            </div>

            <div class="recipe-body flex flex-1 flex-col items-center rounded-[2rem] border border-claret bg-bordeaux px-6 pb-6 pt-24 text-center">
              <p class="inline-flex items-center gap-2 rounded-full bg-claret/60 px-3 py-1 text-sm text-cream/80">
                <i class="fa-solid fa-store text-xs"></i>
                ${recipes[i].publisher}
              </p>
              <h3 class="mt-4 mb-6 line-clamp-2 min-h-15 font-display text-2xl font-semibold leading-tight">
                ${recipes[i].title}
              </h3>
              <button
                onclick="GetRecipeWithCertainId('${recipes[i].id}')"
                type="button"
                class="cursor-pointer view-recipe-btn mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full bg-garnet px-5 py-3 font-semibold after:absolute after:inset-0 after:z-20"
              >
                View recipe
                <i class="fa-solid fa-arrow-right text-sm"></i>
              </button>
            </div>
          </article>
    `;
  }
  recipesGrid.innerHTML = box;
}
async function GetRecipeWithCertainId(id) {
  try {
    recipeDetail.classList.remove("hidden");
    loadingSpinner.classList.remove("hidden");
    let response = await fetch(
      `https://forkify-api.jonas.io/api/v2/recipes/${id}?key=0ab7a5b5-e3b5-4f74-a843-bde4916403eb`,
    );
    let data = await response.json();

    dispalyRecipeDetails(data.data.recipe);
    recipeError.classList.add("hidden");

    loadingSpinner.classList.add("hidden");
  } catch (e) {
    recipeError.classList.remove("hidden");
    loadingSpinner.classList.add("hidden");
  }
}

function validateTodoInput() {
  const isValid = todoRegex.test(searchInput.value);

  // Update validation message
  todoError.classList.toggle("hidden", isValid);

  return isValid;
}

closeModalBtn.addEventListener("click", function () {
  recipeDetail.classList.add("hidden");
});

function dispalyRecipeDetails(recipe) {
  let ingredientsHTML = recipe.ingredients
    .map((ingredient) => {
      let { quantity, unit, description } = ingredient;

      let amount =
        quantity !== null && quantity !== undefined
          ? `${quantity} ${unit}`.trim()
          : "";

      return `
        <li class="ingredient flex gap-4 border-b border-claret/60 py-3">
          ${
            amount
              ? `<span class="w-24 shrink-0 font-semibold tabular-nums">${amount}</span>`
              : ""
          }
          <span class="text-cream/80">${description}</span>
        </li>
      `;
    })
    .join("");

  let box = `
    <div class="grid lg:grid-cols-5">
      <figure class="relative min-h-72 lg:col-span-2">
        <img
          id="detailsImage"
          src="${recipe.image_url}"
          alt="${recipe.title}"
          class="absolute inset-0 size-full bg-garnet object-cover"
        >
      </figure>

      <div class="p-6 sm:p-10 lg:col-span-3">
        <p class="inline-flex items-center gap-2 rounded-full bg-claret/60 px-3 py-1 text-sm text-cream/80">
          <i class="fa-solid fa-store text-xs"></i>
          <span id="detailsPublisher">${recipe.publisher}</span>
        </p>

        <h2 id="detailsTitle" class="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">
          ${recipe.title}
        </h2>

        <ul class="mt-6 flex flex-wrap gap-3">
          <li class="inline-flex items-center gap-3 rounded-full border border-claret bg-espresso/60 py-1.5 pl-1.5 pr-5">
            <span class="grid size-8 place-items-center rounded-full bg-chili text-sm">
              <i class="fa-regular fa-clock"></i>
            </span>
            <span>
              <span id="detailsTime" class="font-semibold">${recipe.cooking_time}</span>
              minutes
            </span>
          </li>

          <li class="inline-flex items-center gap-3 rounded-full border border-claret bg-espresso/60 py-1.5 pl-1.5 pr-5">
            <span class="grid size-8 place-items-center rounded-full bg-chili text-sm">
              <i class="fa-solid fa-users"></i>
            </span>
            <span>
              <span id="detailsServings" class="font-semibold">${recipe.servings}</span>
              servings
            </span>
          </li>
        </ul>

        <h3 class="mt-10 font-display text-2xl font-semibold">Ingredients</h3>

        <ul id="ingredientsList" class="mt-4">
          ${ingredientsHTML}
        </ul>

        <a
          id="detailsSource"
          href="${recipe.source_url}"
          target="_blank"
          rel="noopener noreferrer"
          class="search-btn mt-10 inline-flex items-center gap-3 rounded-full bg-chili px-7 py-3.5 font-semibold text-cream"
        >
          View full directions
          <i class="fa-solid fa-arrow-up-right-from-square text-sm"></i>
        </a>
      </div>
    </div>
  `;

  recipebox.innerHTML = box;
}

document.addEventListener("click", function (e) {
  if (e.target === modalOverlay) {
    recipeDetail.classList.add("hidden");
  }
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    recipeDetail.classList.add("hidden");
  }
});
