import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import type {Relation} from "typeorm"

import { Cafe } from '../cafe/cafe.entity.js';
import { OrderItem } from '../orderItem/orderItem.entity.js';

@Entity('order')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  order_id: string;

  @ManyToOne(() => Cafe, (cafe) => cafe.orders)
  @JoinColumn({ name: 'cafe_id' })
  cafe: Relation<Cafe>;

  @Column({ length: 100 })
  order_name: string;

  @Column({ length: 500 })
  order_description: string;

  @Column({ type: 'varchar', length: 500 })
  order_image: string;

  @OneToMany(() => OrderItem, (orderItem) => orderItem.order)
  orderItems: OrderItem[];
}