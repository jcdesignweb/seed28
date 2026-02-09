import { FavoriteOrmEntity } from '../../../modules/favorite/infrastructure/persistence/favorite.orm-entity';
import { Entity, Column, PrimaryColumn, OneToMany } from 'typeorm';

@Entity('bulls')
export class BullOrmEntity {
  @PrimaryColumn()
  id: number;

  @Column()
  caravana: string;

  @Column()
  nombre: string;

  @Column()
  uso: string;

  @Column()
  origen: string;

  @Column()
  pelaje: string;

  @Column()
  raza: string;

  @Column({ name: 'edad_meses' })
  edadMeses: number;

  @Column({
    name: 'caracteristica_destacada',
    type: 'varchar',
    nullable: true,
  })
  caracteristicaDestacada?: string;

  @Column({ type: 'jsonb' })
  stats: {
    crecimiento: number;
    facilidad_parto: number;
    reproduccion: number;
    moderacion: number;
    carcasa: number;
  };

  @OneToMany(() => FavoriteOrmEntity, (favorite) => favorite.bull)
  favorites: FavoriteOrmEntity[];
}
