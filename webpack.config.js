const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const webpack = require("webpack");
const Dotenv = require("dotenv-webpack");

module.exports = (_env, argv = {}) => {
  const mode = argv.mode || "production";
  const isProduction = mode === "production";

  return {
    mode,
    entry: {
      index: "./src/index.ts",
      customization: "./src/customization.ts",
    },
    output: {
      path: __dirname + "/dist",
      filename: "[name].js",
      clean: true,
    },
    module: {
      rules: [
        {
          test: /\.(js|ts)$/i,
          exclude: /node_modules/,
          use: "ts-loader",
        },
        {
          test: /\.css$/i,
          oneOf: [
            {
              resourceQuery: /raw/,
              type: "asset/source",
            },
            {
              use: [MiniCssExtractPlugin.loader, "css-loader"],
            },
          ],
        },
      ],
    },
    externals: isProduction
      ? {
          jquery: "jQuery", // Solo excluye jQuery en producción
        }
      : {},
    resolve: {
      extensions: [".js", ".ts", ".json"],
    },
    plugins: [
      new Dotenv(),
      new MiniCssExtractPlugin({ filename: "[name].css" }),
      !isProduction &&
        new webpack.ProvidePlugin({
          $: ["jquery", "default"],
          jQuery: ["jquery", "default"],
        }),
      new HtmlWebpackPlugin({
        filename: "index.html",
        template: "./src/index.html",
        favicon: "./src/favicon.svg",
        inject: "body",
        chunks: ["index"],
      }),
      new HtmlWebpackPlugin({
        filename: "customization.html",
        template: "./src/customization.html",
        favicon: "./src/favicon.svg",
        inject: "body",
        chunks: ["customization"],
      }),
    ],
    optimization: {
      minimize: isProduction,
      minimizer: [`...`, new CssMinimizerPlugin()],
    },
    devServer: {
      static: {
        directory: __dirname + "/dist",
      },
      devMiddleware: {
        writeToDisk: true, // escribe los archivos a /dist en cada cambio
      },
      port: 3000,
      open: true,
      hot: true,
      watchFiles: ["src/**/*"],
    },
  };
};
