import "./customization.css";
import baseStyles from "./style.min.css?raw";

const defaultColors = {
  "--color-primario": "#313234",
  "--color-secundario": "#ff1a00",
  "--color-secundario-hover": "#e01600",
  "--color-terciario": "#999999",
  "--color-texto-p": "#5e5e5e",
  "--color-borde": "#e0e0e0",
  "--color-fondo-input": "#f8f9fa",
  "--color-fondo-pagina": "#f5f7fa",
  "--color-fondo-tarjeta": "#ffffff",
  "--color-fondo-etiqueta": "#f5f5f5",
  "--color-etiqueta": "#666666",
};

const fieldIds = [
  "blogUrl",
  "textOrImgUrl",
  "resultsPerPage",
  "searchPlaceholder",
  "searchButtonText",
  "initialMessage",
];
const previewContent = document
  .getElementById("previewFrame")
  .attachShadow({ mode: "open" });
const status = document.getElementById("builderStatus");
let searchEngineBundle = "";

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function isImageUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
}

function collectSettings() {
  const colors = Object.fromEntries(
    Array.from(document.querySelectorAll("[data-color]")).map((input) => [
      input.dataset.color,
      input.value,
    ])
  );
  colors["--radio-borde"] = `${document.getElementById("borderRadius").value}px`;

  return {
    blogUrl: document.getElementById("blogUrl").value.trim().replace(/\/+$/, ""),
    textOrImgUrl: document.getElementById("textOrImgUrl").value.trim(),
    resultsPerPage: Math.max(
      1,
      Math.min(100, Number(document.getElementById("resultsPerPage").value) || 10)
    ),
    searchPlaceholder: document.getElementById("searchPlaceholder").value,
    searchButtonText: document.getElementById("searchButtonText").value || "🔎",
    initialMessage: document.getElementById("initialMessage").value,
    colors,
  };
}

function makePreview(settings) {
  const logo = isImageUrl(settings.textOrImgUrl)
    ? `<img src="${escapeHtml(settings.textOrImgUrl)}" alt="Logo del blog">`
    : `<p>${escapeHtml(settings.textOrImgUrl || "Nombre o logo de tu blog")}</p>`;
  const variables = Object.entries(settings.colors)
    .map(([name, value]) => `${name}:${value};`)
    .join("");

  previewContent.innerHTML = `<style>${baseStyles}</style>
    <div class="posts-search-container container" style="${variables}">
      <div class="search-logo">${logo}</div>
      <div class="search-input-container">
        <input type="text" placeholder="${escapeHtml(settings.searchPlaceholder)}">
        <button type="button" id="postPageSearchBtn">${escapeHtml(settings.searchButtonText)}</button>
      </div>
      <p class="posts-search-info">${escapeHtml(settings.initialMessage)}</p>
      <p class="posts-search-info">Se encontraron <b>5</b> resultados para el termino de busqueda : <b>"ar"</b></p>
      <div class="search-results-container" id="searchResultsContainer">
        <div class="pagination-container-info">
          <p>
          Pagina <b>1</b> de <b>1</b>
          </p>
        </div>
        <div class="posts-results-container">
          <article class="post-searched__content">
            <div class="post-content__url"><p>Ejemplo de publicación</p></div>
            <p class="post-content__info"><span class="post-date">Ene 01, 2026</span> - Así se mostrarán aquí las publicaciones que coincidan con la búsqueda.</p>
            <p class="post-content-tags"><span class="tag-text">Ejemplo</span><span class="tag-text">Blogger</span></p>
            <p class="post-content__ad"><span><b>Autor:</b> EDEPTEC</span> | <span><b>Última actualización:</b> Ene 01, 2026</span></p>
          </article>
          <article class="post-searched__content">
            <div class="post-content__url"><p>Este es otro ejemplo de publicación</p></div>
            <p class="post-content__info"><span class="post-date">Ene 03, 2026</span> - Esta es la descripción de la otra publicación.</p>
            <p class="post-content-tags"><span class="tag-text">Ejemplo</span><span class="tag-text">Blogger</span></p>
            <p class="post-content__ad"><span><b>Autor:</b> EDEPTEC</span> | <span><b>Última actualización:</b> Ene 01, 2026</span></p>
          </article>
        </div>
        <div class="pagination-container">
          <ul id="pagination">
            <li><div class="page-number page-li-focus">1</div></li>
            <li><div class="page-number">2</div></li>
            <li><div class="page-number">3</div></li>
          </ul>
        </div>
      </div>
    </div>`;
}

function safeJson(value) {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function updateCodes(settings) {
  document.getElementById("cssCode").value =
    `<style type="text/css">\n${baseStyles}\n</style>`;
  document.getElementById("htmlCode").value =
    '<div id="searchEngineRoot" class="posts-search-container container"></div>';
  document.getElementById("javascriptCode").value = searchEngineBundle
    ? `<script type="text/javascript">\nwindow.BloggerSearchSettings = ${safeJson(settings)};\n${searchEngineBundle}\n</script>`
    : "";
  document.getElementById("completeCode").value = searchEngineBundle
    ? `<style type="text/css">\n${baseStyles}\n</style>\n\n<div id="searchEngineRoot" class="posts-search-container container"></div>\n\n<script type="text/javascript">\nwindow.BloggerSearchSettings = ${safeJson(settings)};\n${searchEngineBundle}\n</script>
    `
    : "";
}

function refresh() {
  const settings = collectSettings();
  document.getElementById("borderRadiusValue").value =
    `${document.getElementById("borderRadius").value} px`;
  makePreview(settings);
  updateCodes(settings);
}

async function loadBundle() {
  const response = await fetch("./index.js");
  if (!response.ok) {
    throw new Error(`No se pudo cargar el bundle del buscador (${response.status}).`);
  }
  searchEngineBundle = await response.text();
  refresh();
  status.textContent = "Códigos listos para copiar.";
  status.classList.remove("error");
}

for (const id of fieldIds) {
  document.getElementById(id).addEventListener("input", refresh);
}
document.querySelectorAll("[data-color]").forEach((input) => {
  input.addEventListener("input", refresh);
});
document.getElementById("borderRadius").addEventListener("input", refresh);

document.getElementById("resetSettings").addEventListener("click", () => {
  document.getElementById("blogUrl").value = "";
  document.getElementById("textOrImgUrl").value = "Nombre o logo de tu blog";
  document.getElementById("resultsPerPage").value = "10";
  document.getElementById("searchPlaceholder").value = "Ingrese el termino de busqueda.";
  document.getElementById("searchButtonText").value = "🔎";
  document.getElementById("initialMessage").value =
    "Bienvenido! Para comenzar ingrese el termino de busqueda.";
  document.getElementById("borderRadius").value = "12";
  document.querySelectorAll("[data-color]").forEach((input) => {
    input.value = defaultColors[input.dataset.color];
  });
  refresh();
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const code = document.getElementById(button.dataset.copy);
    if (!code.value) {
      status.textContent = "El código JavaScript todavía no está disponible.";
      status.classList.add("error");
      return;
    }

    try {
      await navigator.clipboard.writeText(code.value);
    } catch {
      code.focus();
      code.select();
      if (!document.execCommand("copy")) {
        status.textContent = "No se pudo copiar. Selecciona y copia el código manualmente.";
        status.classList.add("error");
        return;
      }
    }
    status.textContent = `${button.textContent.trim()} copiado.`;
    status.classList.remove("error");
  });
});

refresh();
loadBundle().catch((error) => {
  status.textContent = error.message;
  status.classList.add("error");
});
