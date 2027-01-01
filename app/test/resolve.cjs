// Prints which file each name leads to for a platform, as Expo's bundler (Metro) picks it: node resolve.cjs <platform> <file>...
const fs = require('node:fs');
const path = require('node:path');
const { resolve } = require('@expo/metro/metro-resolver');
const { getDefaultConfig } = require('expo/metro-config');

const [platform, ...names] = process.argv.slice(2);
const { resolver } = getDefaultConfig(path.join(__dirname, '..'));
const context = {
  ...resolver,
  allowHaste: false,
  preferNativePlatform: platform !== 'web',
  customResolverOptions: {},
  originModulePath: __filename,
  doesFileExist: (file) => fs.existsSync(file),
  fileSystemLookup: (file) => {
    const info = fs.statSync(file, { throwIfNoEntry: false });
    return info ? { exists: true, type: info.isDirectory() ? 'd' : 'f', realPath: fs.realpathSync(file) } : { exists: false };
  },
  getPackage: () => null,
  getPackageForModule: () => null,
  resolveAsset: () => undefined,
  resolveHasteModule: () => undefined,
  resolveHastePackage: () => undefined,
  resolveRequest: undefined,
};
console.log(JSON.stringify(names.map((name) => resolve(context, name, platform).filePath)));
