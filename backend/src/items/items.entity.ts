import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';

import { OrderItem } from '../orderItem/orderItem.entity.js';

@Entity('item')
export class Item {
  @PrimaryGeneratedColumn('uuid')
  item_id: string;

  @Column({ length: 100 })
  item_name: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  item_price: number;

  @OneToMany(() => OrderItem, (orderItem) => orderItem.item)
  orderItems: OrderItem[];
}