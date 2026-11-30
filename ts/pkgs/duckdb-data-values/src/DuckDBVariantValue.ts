import { duckDBValueToSql } from './conversion/duckDBValueToSql.js';
import { jsonFromDuckDBValue } from './conversion/jsonFromDuckDBValue.js';
import { DuckDBToStringOptions } from './DuckDBToStringOptions.js';
import { DuckDBValue } from './DuckDBValue.js';
import { Json } from './Json.js';
import { SpecialDuckDBValue } from './SpecialDuckDBValue.js';

/**
 * One VARIANT value: the value it holds, and that value's own DuckDB type (e.g. INTEGER, DECIMAL(38,10) or
 * STRUCT(a VARCHAR, b INTEGER)). Each row of a VARIANT column can hold a different type.
 *
 * The type is generic because @duckdb/data-types depends on this package: pass a DuckDBType from there.
 *
 * The string, SQL and JSON forms are the held value's.
 */
export class DuckDBVariantValue<
  TType extends { toString(): string } = { toString(): string },
> extends SpecialDuckDBValue {
  public readonly value: Exclude<DuckDBValue, null>;
  public readonly type: TType;

  public constructor(value: Exclude<DuckDBValue, null>, type: TType) {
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
    return `${duckDBValueToSql(this.value)}::VARIANT`;
  }

  public toJson(): Json {
    return jsonFromDuckDBValue(this.value);
  }
}
