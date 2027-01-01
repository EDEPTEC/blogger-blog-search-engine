interface DefaultSettings {
    blogUrl: string;
    textOrImgUrl: string;
    resultsPerPage: number;
    searchPlaceholder: string;
    searchButtonText: string;
    initialMessage: string;
    colors: {
        "--color-primario": string;
        "--color-secundario": string;
        "--color-secundario-hover": string;
        "--color-terciario": string;
        "--color-texto-p": string;
        "--color-borde": string;
        "--color-fondo-input": string;
        "--color-fondo-pagina": string;
        "--color-fondo-tarjeta": string;
        "--color-fondo-etiqueta": string;
        "--color-etiqueta": string;
        "--radio-borde": string;
    };
    monthFormat: string[];
}  