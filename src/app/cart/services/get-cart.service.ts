import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cart } from '../entities/cart.entity';
import { User } from 'src/app/users/entities/user.entity';
import { CartItem } from '../entities/cart-item.entity';

@Injectable()
export class GetCartService {
  constructor(@InjectRepository(Cart) private cartRepo: Repository<Cart>) {}

  async getCart(user: User): Promise<Cart | { items: CartItem[] }> {
    const cart = await this.cartRepo.findOne({
      where: { user: { id: user.id } },
      relations: ['items'], // bring the lines (product comes eagerly)
    });
    // no basket yet? return an empty one so the frontend is happy
    return cart ?? { items: [] };
  }
}
