// vue.config.js
module.exports = {
  runtimeCompiler: true,
  chainWebpack: config => {
    config.module.rules.delete('eslint');
}  
}