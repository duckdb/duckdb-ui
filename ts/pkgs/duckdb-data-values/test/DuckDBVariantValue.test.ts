import { INTEGER, LIST, STRUCT, VARCHAR } from '@duckdb/data-types';
import { expect, suite, test } from 'vitest';
import { DuckDBListValue } from '../src/DuckDBListValue';
import { DuckDBStructValue } from '../src/DuckDBStructValue';
import { DuckDBVariantValue } from '../src/DuckDBVariantValue';

suite('DuckDBVariantValue', () => {
  test('keeps the held value and its type', () => {
    const value = new DuckDBVariantValue(42, INTEGER);
    expect(value.value).toBe(42);
    expect(value.type).toBe(INTEGER);
  });
  test('toString is the held value', () => {
    expect(new DuckDBVariantValue(42, INTEGER).toString()).toBe('42');
    expect(new DuckDBVariantValue('hi', VARCHAR).toString()).toBe('hi');
    expect(
      new DuckDBVariantValue(
        new DuckDBListValue([1, 2]),
        LIST(INTEGER),
      ).toString(),
    ).toBe('[1, 2]');
  });
  test('toSql casts the held value to VARIANT', () => {
    expect(new DuckDBVariantValue(42, INTEGER).toSql()).toBe('(42)::VARIANT');
    expect(new DuckDBVariantValue("it's", VARCHAR).toSql()).toBe(
      "('it''s')::VARIANT",
    );
  });
  test('toSql wraps a negative number so the cast applies to all of it', () => {
    expect(new DuckDBVariantValue(-1, INTEGER).toSql()).toBe('(-1)::VARIANT');
    expect(
      new DuckDBVariantValue(
        new DuckDBListValue([-1, 2]),
        LIST(INTEGER),
      ).toSql(),
    ).toBe('([-1, 2])::VARIANT');
  });
  test('toJson is the held value', () => {
    const struct = new DuckDBStructValue([{ key: 'a', value: 1 }]);
    expect(
      new DuckDBVariantValue(struct, STRUCT({ a: INTEGER })).toJson(),
    ).toStrictEqual(struct.toJson());
  });
});
