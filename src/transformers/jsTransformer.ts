import babelJest from 'babel-jest';
import { dirname } from 'path';
import { compatDirname } from 'umi-utils';

const cwd = process.cwd();

module.exports = babelJest.createTransformer({
  presets: [
    require.resolve('@babel/preset-typescript'),
    [
      require.resolve('babel-preset-umi'),
      {
        transformRuntime: false,
      },
    ],
  ],
  plugins: [
    // babel-preset-umi pins @babel/plugin-transform-destructuring@7.4.4, which
    // rewrites a destructuring `catch` parameter without registering a scope
    // binding; @babel/plugin-transform-regenerator 7.29.17+ then emits an
    // undeclared identifier (`_ref = _context.v`). Tracking:
    // https://github.com/babel/babel/issues/18828
    require.resolve('./registerCatchParamBinding'),
    [
      require.resolve('babel-plugin-module-resolver'),
      {
        alias: {
          // Projects don't need to install react, react-dom and enzyme
          react: compatDirname(
            'react/package',
            cwd,
            dirname(require.resolve('react/package.json')),
          ),
          'react-dom': compatDirname(
            'react-dom/package',
            cwd,
            dirname(require.resolve('react-dom/package.json')),
          ),
          // enzyme: compatDirname(
          //   'enzyme/package.json',
          //   cwd,
          //   dirname(require.resolve('enzyme/package.json')),
          // ),
          // 'enzyme-adapter-react-16': compatDirname(
          //   'enzyme-adapter-react-16/package.json',
          //   cwd,
          //   dirname(require.resolve('enzyme-adapter-react-16/package.json')),
          // ),
        },
      },
      'umi-test',
    ],
  ],
});
