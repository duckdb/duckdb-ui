import { getDuckDBTimestampStringFromSeconds } from './conversion/dateTimeStringConversion.js';
import { Json } from '@duckdb/data-types';
import { SpecialDuckDBValue } from './SpecialDuckDBValue.js';

export class DuckDBTimestampSecondsValue extends SpecialDuckDBValue {
  public readonly seconds: bigint;

  constructor(seconds: bigint) {
    super();
    this.seconds = seconds;
  }

  public toDuckDBString(): string {
    return getDuckDBTimestampStringFromSeconds(this.seconds);
  }

  public toSql(): string {
    return `TIMESTAMP_S '${this.toDuckDBString()}'`;
  }

  public toJson(): Json {
    return this.toDuckDBString();
  }
}
