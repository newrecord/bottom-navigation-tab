const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '..');
const config = getDefaultConfig(projectRoot);
const escapePath = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const rootModulesToBlock = [
  'react',
  'react-dom',
  'react-native',
  'react-native-svg',
  'react-native-web',
].map((name) => new RegExp(`${escapePath(path.join(workspaceRoot, 'node_modules', name))}[/\\\\].*`));

config.watchFolders = [workspaceRoot];
config.resolver.extraNodeModules = {
  react: path.resolve(projectRoot, 'node_modules/react'),
  'react-dom': path.resolve(projectRoot, 'node_modules/react-dom'),
  'react-native': path.resolve(projectRoot, 'node_modules/react-native'),
  'react-native-svg': path.resolve(projectRoot, 'node_modules/react-native-svg'),
  'react-native-web': path.resolve(projectRoot, 'node_modules/react-native-web'),
};
config.resolver.blockList = [
  ...(Array.isArray(config.resolver.blockList) ? config.resolver.blockList : []),
  ...rootModulesToBlock,
];
config.resolver.resolverMainFields = ['react-native', 'browser', 'main'];
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'react-native-bottom-navigation-tab') {
    return {
      filePath: path.join(workspaceRoot, 'src/index.ts'),
      type: 'sourceFile',
    };
  }

  return context.resolveRequest(context, moduleName, platform);
};
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];

module.exports = config;
