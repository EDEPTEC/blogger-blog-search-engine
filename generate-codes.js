
const fs = require("fs");
const path = require("path");

const root = __dirname;

const files = {
  javascript: path.join(root, "dist/index.js"),
  css: path.join(root, "src/style.min.css"),
};

const outputDir = path.join(root, "codes");
const outputFile = path.join(outputDir, "index.html");
const readmePath = path.join(root, "README.md");
const beginMarker = "<!-- BEGIN GENERATED BLOGGER EMBED -->";
const endMarker = "<!-- END GENERATED BLOGGER EMBED -->";

const javascript = fs.readFileSync(files.javascript, "utf8");
const css = fs.readFileSync(files.css, "utf8");

const html = `
<style type = "text/css">
  ${css}
</style>

<div id="searchEngineRoot" class="posts-search-container container"></div>

<script src="https://code.jquery.com/jquery-4.1.0.min.js" integrity="sha256-hjRvPkFLO1JGZFMXGrzdpG6TlsHDyjp4PQeqLWRcMzk=" crossorigin="anonymous"></script>

<script type = "text/javascript">
  ${javascript}
</script>
`;

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputFile, html, "utf8");

const readme = fs.readFileSync(readmePath, "utf8");
const beginIndex = readme.indexOf(beginMarker);
const existingEndIndex = readme.indexOf(endMarker, beginIndex + beginMarker.length);
if (
  beginIndex === -1 ||
  existingEndIndex === -1 ||
  readme.indexOf(beginMarker, beginIndex + beginMarker.length) !== -1 ||
  readme.indexOf(endMarker, existingEndIndex + endMarker.length) !== -1
) {
  throw new Error(
    "README.md debe contener exactamente un par de marcadores del código Blogger, en el orden correcto"
  );
}

const generatedSection = `${beginMarker}\n\n\`\`\`html\n${html.trim()}\n\`\`\`\n\n${endMarker}`;
const readmeWithGeneratedCode =
  readme.slice(0, beginIndex) +
  generatedSection +
  readme.slice(existingEndIndex + endMarker.length);
fs.writeFileSync(readmePath, readmeWithGeneratedCode, "utf8");

console.log("HTML generado correctamente:", outputFile);
console.log("Código Blogger actualizado en README.md");
