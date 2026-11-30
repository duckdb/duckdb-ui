import {
  DuckDBDecimalFormatOptions,
  stringFromDecimal,
} from './conversion/stringFromDecimal.js';
import { Json } from '@duckdb/data-types';
import { SpecialDuckDBValue } from './SpecialDuckDBValue.js';

export class DuckDBDecimalValue extends SpecialDuckDBValue {
  public readonly scaledValue: bigint;

  public readonly scale: number;

  constructor(scaledValue: bigint, scale: number) {
    super();
    this.scaledValue = scaledValue;
    this.scale = scale;
  }

  public toDuckDBString(): string {
    return stringFromDecimal(this.scaledValue, this.scale);
  }

  public toSql(): string {
    const str = this.toDuckDBString();
    // Calculate width (precision) - total number of digits
    const width = (
      this.scaledValue < 0 ? -this.scaledValue : this.scaledValue
    ).toString().length;
    return `${str}::DECIMAL(${width}, ${this.scale})`;
  }

  /** Returns a string representation appropriate to the host environment's current locale. */

  public toLocaleString(
    locales?: string | string[],
    options?: DuckDBDecimalFormatOptions,
  ): string {
    return stringFromDecimal(this.scaledValue, this.scale, {
      locales,
      options,
    });
  }

  public toJson(): Json {
    return this.toDuckDBString();
  }
}
