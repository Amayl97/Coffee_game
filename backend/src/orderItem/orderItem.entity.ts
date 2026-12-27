import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  Column,
} from 'typeorm';

import type { Relation } from 'typeorm';

import { Order } from '../order/order.entity.js';
import { Item } from '../items/items.entity.js';

@Entity('order_item')
export class OrderItem {
  @PrimaryGeneratedColumn('uuid')
  order_item_id: string;

  @ManyToOne(() => Order, (order) => order.orderItems)
  @JoinColumn({ name: 'order_id' })
  order: Relation<Order>;

  @ManyToOne(() => Item, (item) => item.orderItems)
  @JoinColumn({ name: 'item_id' })
  item: Relation<Item>;

  @Column()
  quantity: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  unit_price: number;
}