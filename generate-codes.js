
const fs = require("fs");
const path = require("path");

const root = __dirname;

const files = {
  javascript: path.join(root, "dist/index.js"),
  css: path.join(root, "src/style.min.css"),
};

const outputDir = path.join(root, "codes");
const outputFile = path.join(outputDir, "index.html");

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

console.log("HTML generado correctamente:", outputFile);
