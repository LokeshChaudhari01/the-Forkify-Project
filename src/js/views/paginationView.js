import Views from "./View.js";
import icons from "url:../../img/icons.svg";

class PaginationView extends Views {
  _parentEL = document.querySelector(".pagination");

  addHandlerClick(handler) {
    this._parentEL.addEventListener("click", function (e) {
      const btn = e.target.closest(".btn--inline");
      if (!btn) return;

      const goToPage = +btn.dataset.goto;

      handler(goToPage);
    });
  }

  _generateMarkup() {
    const currPage = this._data.page;
    const numPages = Math.ceil(
      this._data.results.length / this._data.resultsPerPage
    );
    console.log(numPages);

    // page 1 and also there are other pages
    if (currPage === 1 && numPages > 1) {
      return ` <button data-goto='${
        currPage + 1
      }' class="btn--inline pagination__btn--next">
            <span>Page ${currPage + 1}</span>
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-right"></use>
            </svg>
          </button>`;
    }

    // page in between
    if (currPage > 1 && currPage < numPages) {
      return `<button data-goto='${
        currPage - 1
      }' class="btn--inline pagination__btn--prev">
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-left"></use>
            </svg>
            <span>Page ${currPage - 1}</span>
          </button>
          <button data-goto='${
            currPage + 1
          }' class="btn--inline pagination__btn--next">
            <span>Page ${currPage + 1}</span>
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-right"></use>
            </svg>
          </button>`;
    }

    // last page
    if (currPage > 1 && currPage === numPages) {
      return `<button data-goto='${
        currPage - 1
      }' class="btn--inline pagination__btn--prev">
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-left"></use>
            </svg>
            <span>Page ${currPage - 1}</span>
          </button>`;
    }

    // only one page
    if (numPages === 1) {
      return ``;
    }
  }
}

export default new PaginationView();
