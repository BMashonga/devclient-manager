import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Project } from '../../projects/entities/project.entity';
import { User } from '../../users/entities/user.entity';

@Entity('internal_updates')
export class InternalUpdate {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'clob' })
  content: string;

  @Column({ type: 'clob', nullable: true })
  blocker: string;

  @ManyToOne(() => Project, { nullable: false, eager: true })
  project: Project;

  @ManyToOne(() => User, { nullable: false, eager: true })
  developer: User;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}