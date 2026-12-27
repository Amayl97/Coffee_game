import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';

import { User } from '../user/user.entity.js';
import { Order } from '../order/order.entity.js';

@Entity('cafe')
export class Cafe {
  @PrimaryGeneratedColumn('uuid')
  cafe_id: string;

  @OneToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ length: 100 })
  cafe_name: string;

  @OneToMany(() => Order, (order) => order.cafe)
  orders: Order[];

  @CreateDateColumn()
  created_at: Date;

}