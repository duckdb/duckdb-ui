import {
  BIGINT,
  DECIMAL,
  DOUBLE,
  INTEGER,
  LIST,
  STRUCT,
  VARCHAR,
} from '@duckdb/data-types';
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
  test('toSql casts the held value to its type, then to VARIANT', () => {
    expect(new DuckDBVariantValue(42, INTEGER).toSql()).toBe(
      '(42)::INTEGER::VARIANT',
    );
    expect(new DuckDBVariantValue("it's", VARCHAR).toSql()).toBe(
      "('it''s')::VARCHAR::VARIANT",
    );
  });
  test('toSql keeps a type DuckDB would not infer from the literal', () => {
    expect(new DuckDBVariantValue(1.5, DOUBLE).toSql()).toBe(
      '(1.5)::DOUBLE::VARIANT',
    );
    expect(new DuckDBVariantValue(42, BIGINT).toSql()).toBe(
      '(42)::BIGINT::VARIANT',
    );
    expect(new DuckDBVariantValue(1.5, DECIMAL(10, 2)).toSql()).toBe(
      '(1.5)::DECIMAL(10,2)::VARIANT',
    );
  });
  test('toSql wraps a negative number so the cast applies to all of it', () => {
    expect(new DuckDBVariantValue(-1, INTEGER).toSql()).toBe(
      '(-1)::INTEGER::VARIANT',
    );
    expect(
      new DuckDBVariantValue(
        new DuckDBListValue([-1, 2]),
        LIST(INTEGER),
      ).toSql(),
    ).toBe('([-1, 2])::INTEGER[]::VARIANT');
  });
  test('toSql keeps the minimum of a signed type in range', () => {
    expect(new DuckDBVariantValue(-2147483648, INTEGER).toSql()).toBe(
      '(-2147483648)::INTEGER::VARIANT',
    );
  });
  test('toJson is the held value', () => {
    const struct = new DuckDBStructValue([{ key: 'a', value: 1 }]);
    expect(
      new DuckDBVariantValue(struct, STRUCT({ a: INTEGER })).toJson(),
    ).toStrictEqual(struct.toJson());
  });
});
