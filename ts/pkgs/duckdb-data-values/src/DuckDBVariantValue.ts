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
    // Cast to the held type first, otherwise DuckDB infers one from the literal (a DOUBLE 1.5 would become
    // DECIMAL(2,1)). The value is parenthesised so the cast applies to all of it: `::` binds tighter than unary
    // minus, so -2147483648::INTEGER would parse as -(2147483648::INTEGER) and overflow.
    return `(${duckDBValueToSql(this.value)})::${this.type.toString()}::VARIANT`;
  }

  public toJson(): Json {
    return jsonFromDuckDBValue(this.value);
  }
}
