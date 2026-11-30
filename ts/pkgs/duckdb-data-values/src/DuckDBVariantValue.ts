import { DuckDBType, Json } from '@duckdb/data-types';
import { duckDBValueToSql } from './conversion/duckDBValueToSql.js';
import { jsonFromDuckDBValue } from './conversion/jsonFromDuckDBValue.js';
import { DuckDBToStringOptions } from './DuckDBToStringOptions.js';
import { DuckDBValue } from './DuckDBValue.js';
import { SpecialDuckDBValue } from './SpecialDuckDBValue.js';

/**
 * One VARIANT value: the value it holds, and that value's own DuckDB type (e.g. INTEGER, DECIMAL(38,10) or
 * STRUCT(a VARCHAR, b INTEGER)). Each row of a VARIANT column can hold a different type, so unlike other values the
 * type is stored with the value rather than only in the column's type.
 *
 * The string, SQL and JSON forms are the held value's.
 */
export class DuckDBVariantValue extends SpecialDuckDBValue {
  public readonly value: Exclude<DuckDBValue, null>;
  public readonly type: DuckDBType;

  public constructor(value: Exclude<DuckDBValue, null>, type: DuckDBType) {
    super();
    this.value = value;
    this.type = type;
  }

  public toDuckDBString(toStringOptions?: DuckDBToStringOptions): string {
    return this.value instanceof SpecialDuckDBValue
      ? this.value.toDuckDBString(toStringOptions)
      : String(this.value);
  }

  public toSql(): string {
    // Parenthesised so the cast applies to the whole value: -1::VARIANT would parse as -(1::VARIANT).
    return `(${duckDBValueToSql(this.value)})::VARIANT`;
  }

  public toJson(): Json {
    return jsonFromDuckDBValue(this.value);
  }
}
