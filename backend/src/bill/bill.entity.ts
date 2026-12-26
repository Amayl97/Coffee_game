import {
  Entity,
  PrimaryGeneratedColumn,
  OneToOne,
  JoinColumn,
  Column,
} from 'typeorm';

import { Order } from '../order/order.entity.js';

@Entity('bill')
export class Bill {
  @PrimaryGeneratedColumn('uuid')
  bill_id: string;

  @OneToOne(() => Order)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  total_bill: number;
}