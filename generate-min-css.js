const fs = require("node:fs/promises");
const path = require("node:path");
const { cssnanoMinify } = require("css-minimizer-webpack-plugin");

const sourcePath = path.join(__dirname, "src", "style.css");
const outputPath = path.join(__dirname, "src", "style.min.css");

async function generateMinifiedCss() {
  const source = await fs.readFile(sourcePath, "utf8");
  const result = await cssnanoMinify(
    { [sourcePath]: source },
    undefined,
    { preset: "default" }
  );

  if (result.warnings.length > 0) {
    throw new Error(result.warnings.join("\n"));
  }

  await fs.writeFile(outputPath, result.code, "utf8");
  console.log("CSS minificado generado:", outputPath);
}

generateMinifiedCss().catch((error) => {
  console.error("No se pudo generar el CSS minificado:", error);
  process.exitCode = 1;
});
