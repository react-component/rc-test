const transformer = require('../lib/transformers/jsTransformer');

describe('jsTransformer compatibility', () => {
  it('preserves the legacy behavior when a callback reads a binding before initialization', () => {
    const invoke = (callback) => callback();
    const result = invoke(() => result);

    expect(result).toBeUndefined();
  });

  it('leaves dynamic imports to Jest when native import is supported', () => {
    const { code } = transformer.process('import("./native-module.mjs");', __filename, {
      config: { cwd: process.cwd(), rootDir: process.cwd() },
      supportsDynamicImport: true,
      supportsStaticESM: false,
    });

    expect(code).toMatch(/\bimport\(["']\.\/native-module\.mjs["']\)/);
  });

  it('transforms dynamic imports when Jest runs without native import support', () => {
    const { code } = transformer.process('import("./native-module.mjs");', __filename, {
      config: { cwd: process.cwd(), rootDir: process.cwd() },
      supportsDynamicImport: false,
      supportsStaticESM: false,
    });

    expect(code).toMatch(/\brequire\(["']\.\/native-module\.mjs["']\)/);
  });
});
