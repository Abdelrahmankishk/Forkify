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
  } catch (e) {
    recipesSection.classList.add("hidden");
    RecipesAlert.classList.remove("hidden");
  }
}

function displayRecipes(recipes) {
  let box = "";
  for (let i = 0; i < recipes.length; i++) {
    box += `
    <article  class="recipe-card relative flex flex-col pt-16">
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
                class="view-recipe-btn mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full bg-garnet px-5 py-3 font-semibold after:absolute after:inset-0 after:z-20"
              >
                View recipe ${recipes[i].id}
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
    let response = await fetch(
      `https://forkify-api.jonas.io/api/v2/recipes/${id}?key=0ab7a5b5-e3b5-4f74-a843-bde4916403eb`,
    );
    let data = await response.json();

    console.log(data.data.recipe);
  } catch (e) {
    alert("error");
  }
}
// GetRecipeWithCertainId("664c8f193e7aa067e94e8a12");

function validateTodoInput() {
  const isValid = todoRegex.test(searchInput.value);

  // Update validation message
  todoError.classList.toggle("hidden", isValid);

  return isValid;
}

closeModalBtn.addEventListener("click", function () {
  recipeDetail.classList.add("hidden");
});
