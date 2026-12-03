import babelJest from 'babel-jest';
import { compatDirname } from 'umi-utils';
import { dirname } from 'path';

const cwd = process.cwd();

module.exports = babelJest.createTransformer({
  presets: [
    [
      require.resolve('@babel/preset-env'),
      {
        targets: { node: 'current' },
        // Let babel-jest tell preset-env whether native import() is available.
        modules: 'auto',
        // Keep the legacy preset's block scoping behavior for downstream suites.
        include: ['transform-block-scoping'],
      },
    ],
    require.resolve('@babel/preset-typescript'),
    require.resolve('@babel/preset-react'),
  ],
  plugins: [
    // Syntax/transform parity with the previously used babel-preset-umi.
    require.resolve('babel-plugin-react-require'),
    require.resolve('babel-plugin-macros'),
    require.resolve('@babel/plugin-proposal-export-default-from'),
    require.resolve('@babel/plugin-proposal-export-namespace-from'),
    [require.resolve('@babel/plugin-proposal-pipeline-operator'), { proposal: 'minimal' }],
    require.resolve('@babel/plugin-proposal-do-expressions'),
    require.resolve('@babel/plugin-proposal-function-bind'),
    [require.resolve('@babel/plugin-proposal-decorators'), { legacy: true }],
    [require.resolve('@babel/plugin-proposal-class-properties'), { loose: true }],
    [
      require.resolve('babel-plugin-module-resolver'),
      {
        alias: {
          // Projects don't need to install react and react-dom
          react: compatDirname('react/package', cwd, dirname(require.resolve('react/package.json'))),
          'react-dom': compatDirname(
            'react-dom/package',
            cwd,
            dirname(require.resolve('react-dom/package.json')),
          ),
        },
      },
      'umi-test',
    ],
  ],
});
