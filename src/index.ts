import { searchSettings } from "./config/searchSettings.ts";
import { fetchData } from "./services/apiService.ts";
import handleSearch from "./utils/handleSearch.ts";
import searchResultsComponent from "./components/searchResultsComponent.ts";

if (process.env.NODE_ENV === "development") {
  require("./style.css");
}

jQuery(async function () {
  const searchRoot = document.getElementById("searchEngineRoot");
  Object.entries(searchSettings.colors).forEach(([property, value]) => {
    searchRoot?.style.setProperty(property, value);
  });

  $("#searchEngineRoot").html(`<div class="search-logo" id="logo"></div>
      <div class="search-input-container">
        <input
          type="text"
          name=""
          id="searchInput"
        /><button type="button" id="postPageSearchBtn"></button>
      </div>
      <p class="posts-search-info"></p>
      <div class="search-results-container" id="searchResultsContainer"></div>`);

  // DOM elements for pagination information and container
  const searchResultsContainer = $("#searchResultsContainer");
  searchResultsContainer.html(searchResultsComponent());

  let searchInfo = $(".posts-search-info");
  let searchInput = $("#searchInput") as JQuery<HTMLInputElement>;
  let postPageSearchBtn = $("#postPageSearchBtn");

  searchInput.attr("placeholder", searchSettings.searchPlaceholder);
  postPageSearchBtn.text(searchSettings.searchButtonText);
  postPageSearchBtn.attr("aria-label", searchSettings.searchButtonText);

  const url = new URL(window.location.href);

  const params = url.searchParams;
  const searchParam = params.get("search");

  searchInfo.text(searchSettings.initialMessage);

  try {
    let data = await fetchData();

    if (searchParam) {
      handleSearch(searchParam, data);
      searchInput.val(searchParam);
    }

    const logoElement = document.getElementById("logo");
    const logoUrl = (() => {
      try {
        const parsedUrl = new URL(searchSettings.textOrImgUrl);
        return ["http:", "https:"].includes(parsedUrl.protocol)
          ? parsedUrl.href
          : null;
      } catch {
        return null;
      }
    })();

    if (logoUrl) {
      const image = document.createElement("img");
      image.src = logoUrl;
      image.alt = "Logo del blog";
      logoElement?.append(image);
    } else {
      const title = document.createElement("p");
      title.textContent = searchSettings.textOrImgUrl;
      logoElement?.append(title);
    }

    let searchText = "";

    searchInput.on("input", function () {
      searchText = searchInput.val()?.toLocaleLowerCase() as string;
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
