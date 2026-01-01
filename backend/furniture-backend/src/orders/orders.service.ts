import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { Cart } from 'src/cart/entities/cart.entity';
import { CartItem } from 'src/cart/entities/cart-item.entity';
import { DataSource, In, Not, Repository } from 'typeorm';
import { Furniture } from 'src/furniture/entities/furniture.entity';

@Injectable()
export class OrdersService {
  constructor(
    private readonly dataSource: DataSource,

    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,

    @InjectRepository(OrderItem)
    private readonly orderItemRepo: Repository<OrderItem>,

    @InjectRepository(Cart)
    private readonly cartRepo: Repository<Cart>,

    @InjectRepository(CartItem)
    private readonly cartItemRepo: Repository<CartItem>,

    @InjectRepository(Furniture)
    private readonly furnitureRepo: Repository<Furniture>,
  ) {}

  async placeOrder(userId: number) {
    return this.dataSource.transaction(async (manager) => {
      const cart = await manager.findOne(Cart, {
        where: { user: { id: userId } },
      });

      if (!cart) {
        throw new BadRequestException('Cart is empty');
      }

      const cartItems = await manager.find(CartItem, {
        where: { cart: { id: cart.id } },
        relations: ['furniture'],
      });

      if (cartItems.length === 0) {
        throw new BadRequestException('Cart is empty');
      }

      let totalAmount = 0;

      cartItems.forEach((item) => {
        totalAmount += item.quantity * item.furniture.price;
      });

      const order = manager.create(Order, {
        user: { id: userId },
        totalAmount,
        status: 'Completed',
      });

      const savedOrder = await manager.save(order);

      const orderItems = cartItems.map((item) =>
        manager.create(OrderItem, {
          order: savedOrder,
          furniture: item.furniture,
          quantity: item.quantity,
          priceAtPurchase: item.furniture.price,
        }),
      );

      await manager.save(orderItems);

      await manager.delete(CartItem, { cart: { id: cart.id } });

      return {
        orderId: savedOrder.id,
        totalAmount: savedOrder.totalAmount,
        status: savedOrder.status,
        items: orderItems.map((item) => ({
          furnitureId: item.furniture.id,
          name: item.furniture.name,
          quantity: item.quantity,
          price: item.priceAtPurchase,
          subtotal: item.quantity * item.priceAtPurchase,
        })),
      };
    });
  }

  async getUserOrders(userId: number) {
    return this.orderRepo.find({
      where: { user: { id: userId } },
      order: { createdAt: 'DESC' },
    });
  }

  async getOrderDetails(orderId: number, userId: number) {
    const order = await this.orderRepo.findOne({
      where: { id: orderId, user: { id: userId } },
      relations: ['user'],
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    const items = await this.orderItemRepo.find({
      where: { order: { id: order.id } },
      relations: ['furniture'],
    });

    return {
      orderId: order.id,
      totalAmount: order.totalAmount,
      status: order.status,
      items: items.map((item) => ({
        furnitureId: item.furniture.id,
        name: item.furniture.name,
        quantity: item.quantity,
        price: item.priceAtPurchase,
        subtotal: item.quantity * item.priceAtPurchase,
      })),
    };
  }

  async getMostPurchasedFurniture(userId: number) {
    const purchasedIds = (
      await this.orderItemRepo
        .createQueryBuilder('oi')
        .innerJoin('oi.order', 'o')
        .select('DISTINCT oi.furnitureId', 'id')
        .where('o.userId = :userId', { userId })
        .getRawMany()
    ).map((row) => row.id);

    const popularRows = await this.orderItemRepo
      .createQueryBuilder('oi')
      .innerJoin('oi.furniture', 'f')
      .select('f.id', 'id')
      .where('f.isActive = true')
      .andWhere('f.isDeleted = false')
      .andWhere(purchasedIds.length ? 'f.id NOT IN (:...ids)' : '1=1', {
        ids: purchasedIds,
      })
      .groupBy('f.id')
      .orderBy('COUNT(oi.id)', 'DESC')
      .limit(4)
      .getRawMany();

    if (popularRows.length > 0) {
      return this.furnitureRepo.find({
        where: { id: In(popularRows.map((r) => r.id)) },
      });
    }

    return this.furnitureRepo.find({
      where: {
        isActive: true,
        isDeleted: false,
        ...(purchasedIds.length && {
          id: Not(In(purchasedIds)),
        }),
      },
      order: { createdAt: 'DESC' },
      take: 4,
    });
  }
}
