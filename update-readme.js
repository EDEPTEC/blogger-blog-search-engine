const fs = require("fs");
const path = require("path");

const root = __dirname;

const files = {
  javascript: path.join(root, "dist/index.js"),
  css: path.join(root, "src/style.min.css"),
};

const readmePath = path.join(root, "README.md");

let readmeContent = fs.readFileSync(readmePath, "utf8");
const javascriptContent = fs.readFileSync(files.javascript, "utf8");
const cssContent = fs.readFileSync(files.css, "utf8");

const cssRegexp = /``html\s*<style\b[^>]*>([\s\S]*?)<\/style>\s*``/ig;
const jsRegExp = /``html\s*<script\b[^>]*>([\s\S]*?)<\/script>\s*``/ig;

const generatedEmbedPattern =
  /<!-- BEGIN GENERATED BLOGGER EMBED -->[\s\S]*?<!-- END GENERATED BLOGGER EMBED -->/;
const generatedEmbed = readmeContent.match(generatedEmbedPattern);
if (!generatedEmbed) {
  throw new Error("No se encontró el bloque generado de Blogger en README.md");
}

const updateLegacyCodeBlocks = (content) =>
  content
    .replace(cssRegexp, (match, css) => match.replace(css, `\n${cssContent}\n`))
    .replace(jsRegExp, (match, js) => match.replace(js, `\n${javascriptContent}\n`));
const [beforeGeneratedEmbed, afterGeneratedEmbed] = readmeContent.split(generatedEmbed[0]);
readmeContent =
  updateLegacyCodeBlocks(beforeGeneratedEmbed) +
  generatedEmbed[0] +
  updateLegacyCodeBlocks(afterGeneratedEmbed);

fs.writeFileSync(readmePath, readmeContent, 'utf8');