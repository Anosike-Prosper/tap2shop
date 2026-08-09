import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CartItem } from '../entities/cart-item.entity';
import { User } from 'src/app/users/entities/user.entity';

@Injectable()
export class RemoveCartItemService {
  constructor(
    @InjectRepository(CartItem) private itemRepo: Repository<CartItem>,
  ) {}

  async remove(user: User, itemId: number) {
    const item = await this.itemRepo.findOne({
      where: { id: itemId, cart: { user: { id: user.id } } },
      relations: ['cart', 'cart.user'],
    });
    if (!item) throw new NotFoundException('Cart item not found');

    await this.itemRepo.remove(item);
  }
}
