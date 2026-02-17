const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Ensure proper module resolution
config.resolver.assetExts.push('glb', 'gltf', 'png', 'jpg');
config.resolver.sourceExts.push('jsx', 'js', 'ts', 'tsx');

// Fix web bundling issues
config.resolver.extraNodeModules = config.resolver.extraNodeModules || {};

// Disable experimental features that cause issues
config.transformer.minifierConfig = {
  keep_classnames: true,
  keep_fnames: true,
};

// Handle import.meta for web - exclude problematic packages
config.resolver.blockList = config.resolver.blockList || [];

module.exports = config;
