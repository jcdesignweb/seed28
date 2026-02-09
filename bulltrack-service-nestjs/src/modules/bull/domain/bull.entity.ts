import { BullStats } from './value-objects/bull-stats.vo';

export class Bull {
  constructor(
    public readonly id: number,
    public readonly caravana: string,
    public readonly nombre: string,
    public readonly uso: string,
    public readonly origen: string,
    public readonly pelaje: string,
    public readonly raza: string,
    public readonly edadMeses: number,
    public readonly caracteristicaDestacada: string,
    public readonly stats: BullStats,
    public readonly bullScore: number,
    public readonly isFavorite: boolean,
  ) {}
}
