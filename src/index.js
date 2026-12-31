//import("./style.css"); //uncomment this line on development mode
import { searchSettings } from "./config/searchSettings.js";
import { fetchData } from "./services/apiService.js";
import handleSearch from "./utils/handleSearch.js";
import searchResultsComponent from "./components/searchResultsComponent.js";


jQuery(async function () {
  $("#searchEngineRoot").html(`<div class="search-logo" id="logo"></div>
      <div class="search-input-container">
        <input
          type="text"
          name=""
          id="searchInput"
          placeholder="Ingrese el termino de busqueda."
        /><span id="postPageSearchBtn">🔎︎</span>
      </div>
      <p class="posts-search-info"></p>
      <div class="search-results-container" id="searchResultsContainer"></div>`);

  // DOM elements for pagination information and container
  const searchResultsContainer = $("#searchResultsContainer");
  searchResultsContainer.html(searchResultsComponent());

  let searchInfo = $(".posts-search-info");
  let searchInput = $("#searchInput");
  let postPageSearchBtn = $("#postPageSearchBtn");

  const url = new URL(window.location.href);

  const params = url.searchParams;
  const searchParam = params.get("search");

  searchInfo.html(`Bienvenido! Para comenzar ingrese el termino de busqueda.`);

  try {
    let data = await fetchData();

    if (searchParam) {
      handleSearch(searchParam, data);
      searchInput.val(searchParam);
    }

    $("#logo").append(
      searchSettings.textOrImgUrl.match("^https?://")
        ? `<img src="${searchSettings.textOrImgUrl}" alt="Logo del blog">` //
        : `<p>${searchSettings.textOrImgUrl}</p>`
    );

    let searchText = "";

    searchInput.on("input", function () {
      searchText = searchInput.val().toLocaleLowerCase();
    });

    postPageSearchBtn.on("click", function () {
      handleSearch(searchText, data);
    });

    searchInput.on("keydown", function (Key) {
      if (Key.key !== "Enter") return;
      handleSearch(searchText, data);
    });
  } catch (e) {
    searchInfo.html("Ha ocurrido un error al obtener los datos. Por favor recargue la pagina.");
    return;
  }
});
