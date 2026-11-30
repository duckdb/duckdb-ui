import { getDuckDBDateStringFromDays } from './conversion/dateTimeStringConversion.js';
import { Json } from '@duckdb/data-types';
import { SpecialDuckDBValue } from './SpecialDuckDBValue.js';

export class DuckDBDateValue extends SpecialDuckDBValue {
  public readonly days: number;

  constructor(days: number) {
    super();
    this.days = days;
  }

  public toDuckDBString(): string {
    return getDuckDBDateStringFromDays(this.days);
  }

  public toSql(): string {
    return `DATE '${this.toDuckDBString()}'`;
  }

  public toJson(): Json {
    return this.toDuckDBString();
  }
}
