import {
  Entity,
  PrimaryGeneratedColumn,
  OneToOne,
  JoinColumn,
  Column,
} from 'typeorm';

import { Order } from '../order/order.entity.js';

@Entity('gift_card')
export class GiftCard {
  @PrimaryGeneratedColumn('uuid')
  gift_card_id: string;

  @OneToOne(() => Order)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @Column({ length: 100, nullable: true })
  card_receiver_name: string;

  @Column({ length: 500, nullable: true })
  card_message: string;

  @Column({ length: 100, nullable: true })
  sender: string;
}