import { describe, it, expect } from 'vitest';
import { harmony } from './harmony';

describe('harmony', () => {
  it('keeps the seed color first in triadic', () => {
    const colors = harmony('#8B6CF6', 'triadic');
    expect(colors).toHaveLength(3);
    expect(colors[0]).toBe('#8b6cf6');
  });

  it('makes five monochromatic shades', () => {
    expect(harmony('#8B6CF6', 'monochromatic')).toHaveLength(5);
  });

  it('rejects an invalid color', () => {
    expect(() => harmony('nope', 'triadic')).toThrow();
  });
});