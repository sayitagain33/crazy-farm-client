import postcsspxtoviewport8plugin from "postcss-px-to-viewport-8-plugin";

export default {
  plugins: [
    postcsspxtoviewport8plugin({
      viewportWidth: 375, // 设计稿宽度
      viewportHeight: 667, // 设计稿高度，可选
      unitPrecision: 5, // 转换后的精度，即小数点位数
      viewportUnit: "vw", // 指定需要转换成的视窗单位
      selectorBlackList: [], // 指定不转换为视窗单位的类名
      minPixelValue: 1, // 小于或等于1px不转换为视窗单位
      mediaQuery: false, // 不在媒体查询中转换px
      exclude: [/node_modules/], // 排除node_modules
      include: undefined, // 包含的文件
    }),
  ],
};
