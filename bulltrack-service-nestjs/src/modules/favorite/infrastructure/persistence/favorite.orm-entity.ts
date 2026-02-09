import { BullOrmEntity } from '../../../../modules/bull/infrastructure/bull.orm-entity';
import { UserOrmEntity } from '../../../../modules/user/infrastructure/persistence/user.orm-entity';
import {
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';

@Entity('favorites')
@Unique(['user', 'bull'])
export class FavoriteOrmEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => UserOrmEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: UserOrmEntity;

  @ManyToOne(() => BullOrmEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'bull_id' })
  bull: BullOrmEntity;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
