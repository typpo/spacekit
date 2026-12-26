import { Ephem } from '../src/Ephem';
import { Orbit } from '../src/Orbit';
import { getOrbitShaderVertex } from '../src/shaders';

describe('Hyperbolic orbit calculations', () => {
  test("uses the corrected true-anomaly formula for 'Oumuamua", () => {
    const orbit = new Orbit(
      new Ephem(
        {
          epoch: 2458080.5,
          a: -1.27234500742808,
          e: 1.201133796102373,
          q: 0.2559115812959116,
          n: 0.6867469493413392,
          i: 122.7417062847286,
          om: 24.59690955523242,
          w: 241.8105360304898,
          ma: 51.1576197938249,
          tp: 2458006.01,
        },
        'deg',
      ),
      {},
    );

    const [x, y, z] = orbit.getPositionAtTime(2458080.5);
    const radius = Math.sqrt(x * x + y * y + z * z);

    expect(radius).toBeCloseTo(2.0249705285, 10);
  });

  test('keeps the hyperbolic shader formula parenthesized', () => {
    expect(getOrbitShaderVertex()).toContain(
      'float v = 2.0 * atan(sqrt((e + 1.0) / (e - 1.0)) * tanh(F / 2.0));',
    );
  });
});

describe('Elliptical orbit calculations', () => {
  test.each([-3.1, -0.18, 0.18, 3.1])(
    'recovers the position on a high-eccentricity orbit at E = %s',
    (E) => {
      const e = 0.998;
      const epoch = 2451545;
      const ephem = new Ephem({
        a: 1,
        e,
        epoch,
        i: 0,
        om: 0,
        w: 0,
        ma: E - e * Math.sin(E),
      });
      const [x, y, z] = new Orbit(ephem).getPositionAtTime(epoch);

      expect(x).toBeCloseTo(Math.cos(E) - e, 10);
      expect(y).toBeCloseTo(Math.sqrt(1 - e * e) * Math.sin(E), 10);
      expect(z).toBeCloseTo(0, 10);
    },
  );
});
