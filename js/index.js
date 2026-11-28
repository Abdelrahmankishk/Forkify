async function getRecipes() {
  try {
    let response = await fetch(
      "https://forkify-api.jonas.io/api/v2/recipes?search=pizza&key=0ab7a5b5-e3b5-4f74-a843-bde4916403eb",
    );
    let data = await response.json();

    console.log(data.data.recipes);
  } catch (e) {
    alert("error");
  }
}
//getRecipes();

async function GetRecipeWithCertainId() {
  try {
    let response = await fetch(
      "https://forkify-api.jonas.io/api/v2/recipes/664c8f193e7aa067e94e880a?key=0ab7a5b5-e3b5-4f74-a843-bde4916403eb",
    );
    let data = await response.json();

    console.log(data.data.recipe);
  } catch (e) {
    alert("error");
  }
}
GetRecipeWithCertainId();
