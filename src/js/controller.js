import * as model from "./model.js";
import recipeViews from "./views/recipeViews.js";
import searchViews from "./views/searchViews.js";
import resultViews from "./views/resultViews.js";
import paginationViews from "./views/paginationView.js";

import "core-js/stable";
import "regenerator-runtime/runtime";
// icons is basically the path http://localhost:1234/icons.0809ef97.svg?1752668414306

if (module.hot) {
  module.hot.accept();
}

const controlRecipes = async function () {
  try {
    const id = window.location.hash.slice(1);
    if (!id) return;

    recipeViews.renderSpinner();

    // 1. fetching the recipe
    await model.loadRecipe(id);

    // 2. rendering the recipess
    recipeViews.render(model.state.recipe);
  } catch (err) {
    recipeViews.renderError();
  }
};

const controlSearchResults = async function () {
  try {
    // loading spinner
    resultViews.renderSpinner();

    const query = searchViews.getQuery();
    searchViews.clearInput();
    if (!query) return;
    await model.loadSearchResults(query);

    // rendering data
    resultViews.render(model.searchResultsPerPage());

    // rendering pagination and passing the data required
    paginationViews.render(model.state.search);
  } catch (err) {
    console.log(err);
  }
};

const controlPagination = function (goToPage) {
  // rendering data
  resultViews.render(model.searchResultsPerPage(goToPage));

  // rendering pagination and passing the data required
  paginationViews.render(model.state.search);
};

const controlServings = function (newServings) {
  // updating the servings data
  model.updateServings(newServings);

  // updating UI of recipeview
  recipeViews.renderUpdateServings(model.state.recipe);
};

const init = function () {
  recipeViews.addHandlerRender(controlRecipes);
  recipeViews.addHandlerUpdateServings(controlServings);
  searchViews.addHandlerSearch(controlSearchResults); // publisher-subscriber pattern
  paginationViews.addHandlerClick(controlPagination);
};
init();
