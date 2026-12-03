import type { PluginObj } from '@babel/core';
import { types as t } from '@babel/core';

/**
 * Registers a scope binding for a `catch` parameter that another plugin has
 * replaced by direct node mutation.
 *
 * `babel-preset-umi@1.8.x` pins `@babel/plugin-transform-destructuring@7.4.4`,
 * whose `CatchClause` visitor swaps `catch ({ errors })` for a generated
 * `_ref` without adding it to the scope. `@babel/plugin-transform-regenerator`
 * 7.29.17+ renames catch-parameter bindings, and `Scope#rename` silently does
 * nothing when the binding is missing, so the emitted code writes an
 * undeclared `_ref` and throws `ReferenceError: _ref is not defined`.
 *
 * Babel upstream: https://github.com/babel/babel/issues/18828
 */
export default function registerCatchParamBinding(): PluginObj {
  return {
    name: 'rc-test-register-catch-param-binding',
    visitor: {
      CatchClause: {
        exit(path) {
          const { param } = path.node;
          if (!param || !t.isIdentifier(param)) return;
          if (!path.scope.getBinding(param.name)) {
            path.scope.crawl();
          }
        },
      },
    },
  };
}
