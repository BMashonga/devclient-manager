import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Project } from '../../projects/entities/project.entity';
import { User } from '../../users/entities/user.entity';

@Entity('client_updates')
export class ClientUpdate {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200 })
  title: string;

  @Column({ type: 'clob' })
  content: string;

  @ManyToOne(() => Project, { nullable: false, eager: true })
  project: Project;

  @ManyToOne(() => User, { nullable: false, eager: true })
  projectManager: User;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}