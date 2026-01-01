import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCartDto } from './dto/create-cart.dto';
import { UpdateCartDto } from './dto/update-cart.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Cart } from './entities/cart.entity';
import { Repository } from 'typeorm';
import { CartItem } from './entities/cart-item.entity';
import { Furniture } from 'src/furniture/entities/furniture.entity';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(Cart)
    private readonly cartRepo: Repository<Cart>,

    @InjectRepository(CartItem)
    private readonly cartItemRepo: Repository<CartItem>,

    @InjectRepository(Furniture)
    private readonly furnitureRepo: Repository<Furniture>,
  ) {}
  async getOrCreateCart(userId: number): Promise<Cart> {
    try {
      let cart = await this.cartRepo.findOne({
        where: { user: { id: userId } },
        relations: ['user'],
      });

      if (!cart) {
        cart = this.cartRepo.create({
          user: { id: userId },
        });
        cart = await this.cartRepo.save(cart);
      }

      return cart;
    } catch (error) {
      return error;
    }
  }

  async addToCart(userId: number, dto: CreateCartDto) {
    try {
      const cart = await this.getOrCreateCart(userId);

      const furniture = await this.furnitureRepo.findOneBy({
        id: dto.furnitureId,
        isActive: true,
        isDeleted: false,
      });

      if (!furniture) {
        throw new NotFoundException('Furniture not found');
      }

      let cartItem = await this.cartItemRepo.findOne({
        where: {
          cart: { id: cart.id },
          furniture: { id: furniture.id },
        },
        relations: ['cart', 'furniture'],
      });

      if (cartItem) {
        cartItem.quantity += dto.quantity;
      } else {
        cartItem = this.cartItemRepo.create({
          cart,
          furniture,
          quantity: dto.quantity,
        });
      }

      return this.cartItemRepo.save(cartItem);
    } catch (error) {
      return error;
    }
  }

  async getCart(userId: number) {
    try {
      const cart = await this.cartRepo.findOne({
        where: { user: { id: userId } },
        relations: ['user'],
      });

      if (!cart) return [];

      return this.cartItemRepo.find({
        where: { cart: { id: cart.id } },
        relations: ['furniture'],
      });
    } catch (error) {
      return error;
    }
  }

  async updateCartItem(cartItemId: number, quantity: number) {
    try {
      const item = await this.cartItemRepo.findOneBy({ id: cartItemId });

      if (!item) {
        throw new NotFoundException('Cart item not found');
      }

      item.quantity = quantity;
      return this.cartItemRepo.save(item);
    } catch (error) {
      return error;
    }
  }

  async removeItem(cartItemId: number) {
    try {
      const item = await this.cartItemRepo.findOneBy({ id: cartItemId });

      if (!item) {
        throw new NotFoundException('Cart item not found');
      }

      await this.cartItemRepo.remove(item);
      return { removed: true };
    } catch (error) {
      return error;
    }
  }

  async clearCart(userId: number) {
    try {
      const cart = await this.cartRepo.findOne({
        where: { user: { id: userId } },
      });

      if (!cart) return { cleared: true };

      await this.cartItemRepo.delete({ cart: { id: cart.id } });
      return { cleared: true };
    } catch (error) {
      return error;
    }
  }
}
