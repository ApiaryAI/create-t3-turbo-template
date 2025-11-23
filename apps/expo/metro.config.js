// Learn more: https://docs.expo.dev/guides/monorepos/
const path = require("node:path");
const { getDefaultConfig } = require("expo/metro-config");
const { FileStore } = require("metro-cache");
const { withNativewind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

config.cacheStores = [
  new FileStore({
    root: path.join(__dirname, "node_modules", ".cache", "metro"),
  }),
];

// Exclude Next.js build directory and other build artifacts from Metro's file watching
// Use patterns that work on both Windows (backslashes) and Unix (forward slashes)
config.resolver.blockList = [
  // Exclude Next.js .next directory (matches both / and \ path separators)
  /.*[\/\\]apps[\/\\]nextjs[\/\\]\.next[\/\\].*/,
  // Exclude any .next directory
  /.*[\/\\]\.next[\/\\].*/,
  // Exclude other common build output directories
  /.*[\/\\]\.turbo[\/\\].*/,
  /.*[\/\\]dist[\/\\].*/,
  /.*[\/\\]build[\/\\].*/,
];

/** @type {import('expo/metro-config').MetroConfig} */
module.exports = withNativewind(config);
