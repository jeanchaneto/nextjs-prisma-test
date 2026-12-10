#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/344ab7f53b01a1a371165fbc369360029b027b700124a96b44522f25478e4005/contract';
import endContract from '../../snapshots/344ab7f53b01a1a371165fbc369360029b027b700124a96b44522f25478e4005/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-mariadb/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        table: 'Todo',
        columns: [
          col('createdAt', 'datetime(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('done', 'tinyint(1)', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'mysql/boolean@1' },
          }),
          col('id', 'int', {
            notNull: true,
            default: fn(sql`autoincrement()`),
            codecRef: { codecId: 'mysql/int@1' },
          }),
          col('title', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
