import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { Order } from './order.entity';
import { Furniture } from 'src/furniture/entities/furniture.entity';

@Entity('order_items')
export class OrderItem {
  @PrimaryGeneratedColumn({ type: 'int' })
  id: number;

  @ManyToOne(() => Order, { onDelete: 'CASCADE' })
  order: Order;

  @ManyToOne(() => Furniture)
  furniture: Furniture;

  @Column({ type: 'int' })
  quantity: number;

  @Column({ type: 'int' })
  priceAtPurchase: number;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;
}
