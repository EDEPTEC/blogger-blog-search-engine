const defaultSettings : DefaultSettings = {
  blogUrl: process.env.NODE_ENV === "development" ? process.env.BLOG_URL || "" : "", // Url del blog ej https://blogDeejemplo.blogger.com
  textOrImgUrl: "Nombre o logo de tu blog", // Texto o logo del blog
  resultsPerPage: 10,
  searchPlaceholder: "Ingrese el termino de busqueda.",
  searchButtonText: "🔎",
  initialMessage: "Bienvenido! Para comenzar ingrese el termino de busqueda.",
  colors: {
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
    "--radio-borde": "12px",
  },
  monthFormat: [
    "",
    "Ene",
    "Feb",
    "Mar",
    "Abr",
    "May",
    "Jun",
    "Jul",
    "Ago",
    "Sept",
    "Oct",
    "Nov",
    "Dic",
  ],
};

const customSettings =
  (window as Window & {
    BloggerSearchSettings?: Partial<Omit<typeof defaultSettings, "colors">> & {
      colors?: Partial<typeof defaultSettings.colors>;
    };
  }).BloggerSearchSettings || {};

export const searchSettings = {
  ...defaultSettings,
  ...customSettings,
  colors: {
    ...defaultSettings.colors,
    ...(customSettings.colors || {}),
  },
};
