const path = require("path");
const webpack = require("webpack");

module.exports = {
  entry: {
    vendor: ["vue"], // 把这些依赖打进 dll
  },
  output: {
    path: path.resolve(__dirname, "dll"),
    filename: "[name].dll.js",
    library: "[name]_lib", // DLL 库的全局变量名
  },
  plugins: [
    new webpack.DllPlugin({
      name: "[name]_lib", // 必须和上面的 library 保持一致
      path: path.resolve(__dirname, "dll/[name]-manifest.json"),
    }),
  ],
};
