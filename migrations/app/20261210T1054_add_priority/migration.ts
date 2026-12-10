#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/344ab7f53b01a1a371165fbc369360029b027b700124a96b44522f25478e4005/contract';
import startContract from '../../snapshots/344ab7f53b01a1a371165fbc369360029b027b700124a96b44522f25478e4005/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/a4c3cac0b9327d2c0af78b50b49a2f64f08a78445032446d383f862ef49f2a39/contract';
import endContract from '../../snapshots/a4c3cac0b9327d2c0af78b50b49a2f64f08a78445032446d383f862ef49f2a39/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit } from '@prisma/orm-mariadb/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        table: 'Todo',
        column: col('priority', "enum('LOW','MEDIUM','HIGH')", {
          notNull: true,
          default: lit('MEDIUM'),
          codecRef: { codecId: 'mysql/enum@1', typeParams: { values: ['LOW', 'MEDIUM', 'HIGH'] } },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
