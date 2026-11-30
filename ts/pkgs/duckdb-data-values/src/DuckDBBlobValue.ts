import { stringFromBlob } from './conversion/stringFromBlob.js';
import { Json } from '@duckdb/data-types';
import { SpecialDuckDBValue } from './SpecialDuckDBValue.js';

export class DuckDBBlobValue extends SpecialDuckDBValue {
  public readonly bytes: Uint8Array;

  constructor(bytes: Uint8Array) {
    super();
    this.bytes = bytes;
  }

  public toDuckDBString(): string {
    return stringFromBlob(this.bytes);
  }

  public toSql(): string {
    return `'${this.toDuckDBString()}'::BLOB`;
  }

  public toJson(): Json {
    return this.toDuckDBString();
  }
}
