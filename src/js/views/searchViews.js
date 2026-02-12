class SearchView {
  _parentEL = document.querySelector(".search");

  getQuery() {
    return this._parentEL.querySelector(".search__field").value;
  }

  clearInput() {
    this._parentEL.querySelector(".search__field").value = "";
  }

  addHandlerSearch(handler) {
    this._parentEL.addEventListener("submit", (e) => {
      e.preventDefault();
      handler(); // calling function in controller.js
    });
  }
}

export default new SearchView();
