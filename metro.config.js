const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// 配置路径别名
config.resolver.alias = {
  "@/Components": "./Components", // 示例：@/components 指向 src/components
  //   '@/utils': './src/utils',           // 示例：@/utils 指向 src/utils
  "@/assets": "./assets", // 示例：@/assets 指向根目录的 assets
};

module.exports = config;
