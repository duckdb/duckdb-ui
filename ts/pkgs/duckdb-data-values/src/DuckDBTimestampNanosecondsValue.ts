import { getDuckDBTimestampStringFromNanoseconds } from './conversion/dateTimeStringConversion.js';
import { Json } from '@duckdb/data-types';
import { SpecialDuckDBValue } from './SpecialDuckDBValue.js';

export class DuckDBTimestampNanosecondsValue extends SpecialDuckDBValue {
  public readonly nanoseconds: bigint;

  constructor(nanoseconds: bigint) {
    super();
    this.nanoseconds = nanoseconds;
  }

  public toDuckDBString(): string {
    return getDuckDBTimestampStringFromNanoseconds(this.nanoseconds);
  }

  public toSql(): string {
    return `TIMESTAMP_NS '${this.toDuckDBString()}'`;
  }

  public toJson(): Json {
    return this.toDuckDBString();
  }
}
