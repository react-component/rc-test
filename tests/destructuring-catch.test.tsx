describe('destructuring catch parameter', () => {
  it('works inside an async function', async () => {
    const fail = () => Promise.reject(Object.assign(new Error('boom'), { errors: ['a', 'b'] }));

    const run = async () => {
      try {
        await fail();
      } catch ({ errors }) {
        return errors;
      }
      return null;
    };

    await expect(run()).resolves.toEqual(['a', 'b']);
  });

  it('works inside an async generator', async () => {
    const gen = async function* () {
      try {
        await Promise.resolve();
        throw Object.assign(new Error('boom'), { details: { code: 42 } });
      } catch ({ details: { code } }) {
        yield code;
      }
    };

    const values: number[] = [];
    for await (const value of gen()) {
      values.push(value);
    }
    expect(values).toEqual([42]);
  });
});
