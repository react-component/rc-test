const mockRun = jest.fn(() => Promise.resolve());

jest.mock('../lib', () => ({ default: mockRun }), { virtual: true });

describe('rc-test CLI', () => {
  const originalArgv = process.argv;

  afterEach(() => {
    process.argv = originalArgv;
    mockRun.mockClear();
  });

  it.each([
    ['--watchAll=false', false],
    ['--watchAll=true', true],
    ['--watchAll', true],
    ['--watch-all=false', false],
  ])('passes %s to Jest as a boolean', (flag, expected) => {
    process.argv = ['node', 'rc-test', '--listTests', flag];
    jest.isolateModules(() => require('../bin/rc-test'));
    expect(mockRun).toHaveBeenCalledWith(
      expect.objectContaining({ listTests: true, watchAll: expected }),
    );
  });
});
