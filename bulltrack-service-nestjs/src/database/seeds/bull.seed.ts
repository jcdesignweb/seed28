import { DataSource } from 'typeorm';
import { BullOrmEntity } from '../../modules/bull/infrastructure/bull.orm-entity';
import { bulls } from './json/bulls.json';

export class BullSeed {
  async run(dataSource: DataSource) {
    const repo = dataSource.getRepository(BullOrmEntity);

    const count = await repo.count();
    if (count > 0) return;

    const entities = bulls.map((b) => ({
      id: b.id,
      caravana: b.caravana,
      nombre: b.nombre,
      uso: b.uso,
      origen: b.origen,
      pelaje: b.pelaje,
      raza: b.raza,
      edadMeses: b.edad_meses,
      caracteristicaDestacada: b.caracteristica_destacada ?? undefined,
      stats: b.stats,
    }));

    await repo.save(entities);
  }
}
