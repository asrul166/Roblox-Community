import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, JoinTable, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../users/user.entity';

export enum EventType {
  GAME_EVENT = 'game_event',
  COMMUNITY_MEETUP = 'community_meetup',
  TOURNAMENT = 'tournament',
  WORKSHOP = 'workshop',
}

@Entity('events')
export class Event {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200 })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({
    type: 'enum',
    enum: EventType,
    default: EventType.COMMUNITY_MEETUP,
  })
  type: EventType;

  @Column({ type: 'datetime' })
  startDate: Date;

  @Column({ type: 'datetime', nullable: true })
  endDate: Date;

  @Column({ length: 500, nullable: true })
  location: string;

  @Column({ default: 0 })
  maxParticipants: number;

  @ManyToOne(() => User, (user) => user.createdEvents, { onDelete: 'CASCADE' })
  creator: User;

  @ManyToMany(() => User, (user) => user.joinedEvents)
  @JoinTable({
    name: 'event_participants',
    joinColumn: { name: 'eventId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'userId', referencedColumnName: 'id' },
  })
  participants: User[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
