const expo = require("eslint-config-expo/flat");

module.exports = [
  { ignores: [".expo/**", "dist/**", "expo-env.d.ts"] },
  ...expo,
];
