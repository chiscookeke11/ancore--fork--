import { normalizeAmount } from '../amount';
import { InvalidAmountError } from '../errors';

describe('normalizeAmount', () => {
  const expectInvalid = (amount: unknown, options?: Parameters<typeof normalizeAmount>[1]) => {
    expect(() => normalizeAmount(amount as string | number, options)).toThrow(InvalidAmountError);
  };

  describe('required and numeric input validation', () => {
    it.each([['empty', ''], ['whitespace', '   '], ['undefined', undefined]])(
      'rejects %s input',
      (_label, amount) => expectInvalid(amount)
    );

    it.each(['abc', '1e3', '0x10', 'NaN', 'Infinity', '-Infinity'])(
      'rejects non-decimal numeric string %s',
      (amount) => expectInvalid(amount)
    );

    it.each([NaN, Infinity, -Infinity])('rejects non-finite number %s', (amount) =>
      expectInvalid(amount)
    );

    it('rejects negative values with the default minimum', () => {
      expectInvalid('-0.1');
    });
  });

  describe('precision', () => {
    it('accepts exactly seven decimal places', () => {
      expect(normalizeAmount('1.1234567')).toBe('1.1234567');
    });

    it('rejects non-zero digits beyond the configured precision', () => {
      expectInvalid('1.12345678');
    });

    it('accepts trailing zeroes beyond the configured precision', () => {
      expect(normalizeAmount('1.23000000')).toBe('1.23');
    });

    it('supports a custom precision', () => {
      expect(normalizeAmount('1.234', { precision: 3 })).toBe('1.234');
      expectInvalid('1.2345', { precision: 3 });
    });
  });

  describe('zero handling', () => {
    it('rejects zero by default', () => {
      expectInvalid('0');
    });

    it('accepts zero when allowZero is true', () => {
      expect(normalizeAmount('0', { allowZero: true })).toBe('0');
    });

    it('rejects zero when allowZero is explicitly false', () => {
      expectInvalid('0', { allowZero: false });
    });
  });

  describe('minimum and maximum boundaries', () => {
    it('accepts the exact minimum and rejects values below it', () => {
      expect(normalizeAmount('1.25', { min: '1.25' })).toBe('1.25');
      expectInvalid('1.2499999', { min: '1.25' });
    });

    it('accepts the exact maximum and rejects values above it', () => {
      expect(normalizeAmount('10', { max: '10' })).toBe('10');
      expectInvalid('10.0000001', { max: '10' });
    });

    it('supports numeric min and max options', () => {
      expect(normalizeAmount('2', { min: 1, max: 2 })).toBe('2');
      expectInvalid('0.9', { min: 1 });
      expectInvalid('2.1', { max: 2 });
    });
  });

  describe('number inputs', () => {
    it('normalizes 0.1 without floating-point artifacts', () => {
      expect(normalizeAmount(0.1)).toBe('0.1');
    });

    it('documents the toFixed conversion for very small numbers', () => {
      expect(normalizeAmount(1e-7)).toBe('0.0000001');
    });

    it('rejects numbers whose toFixed representation uses exponential notation', () => {
      // Number#toFixed returns exponential notation at 1e21 and above.
      expectInvalid(1e21);
    });
  });

  it('removes unnecessary fractional zeroes from normalized output', () => {
    expect(normalizeAmount('00012.3400000')).toBe('12.34');
  });
});
