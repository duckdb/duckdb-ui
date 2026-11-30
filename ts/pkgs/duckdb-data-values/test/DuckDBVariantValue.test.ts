import { expect, suite, test } from 'vitest';
import { DuckDBListValue } from '../src/DuckDBListValue';
import { DuckDBStructValue } from '../src/DuckDBStructValue';
import { DuckDBVariantValue } from '../src/DuckDBVariantValue';

// Stands in for a DuckDBType from @duckdb/data-types, which depends on this package.
const type = (name: string) => ({ toString: () => name });

suite('DuckDBVariantValue', () => {
  test('keeps the held value and its type', () => {
    const value = new DuckDBVariantValue(42, type('INTEGER'));
    expect(value.value).toBe(42);
    expect(value.type.toString()).toBe('INTEGER');
  });
  test('toString is the held value', () => {
    expect(new DuckDBVariantValue(42, type('INTEGER')).toString()).toBe('42');
    expect(new DuckDBVariantValue('hi', type('VARCHAR')).toString()).toBe('hi');
    expect(
      new DuckDBVariantValue(
        new DuckDBListValue([1, 2]),
        type('INTEGER[]'),
      ).toString(),
    ).toBe('[1, 2]');
  });
  test('toSql casts the held value to VARIANT', () => {
    expect(new DuckDBVariantValue(42, type('INTEGER')).toSql()).toBe(
      '(42)::VARIANT',
    );
    expect(new DuckDBVariantValue("it's", type('VARCHAR')).toSql()).toBe(
      "('it''s')::VARIANT",
    );
  });
  test('toSql wraps a negative number so the cast applies to all of it', () => {
    expect(new DuckDBVariantValue(-1, type('INTEGER')).toSql()).toBe(
      '(-1)::VARIANT',
    );
    expect(
      new DuckDBVariantValue(
        new DuckDBListValue([-1, 2]),
        type('INTEGER[]'),
      ).toSql(),
    ).toBe('([-1, 2])::VARIANT');
  });
  test('toJson is the held value', () => {
    const struct = new DuckDBStructValue([{ key: 'a', value: 1 }]);
    expect(
      new DuckDBVariantValue(struct, type('STRUCT(a INTEGER)')).toJson(),
    ).toStrictEqual(struct.toJson());
  });
});
