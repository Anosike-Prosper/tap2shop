import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CartItem } from '../entities/cart-item.entity';
import { User } from 'src/app/users/entities/user.entity';

@Injectable()
export class UpdateCartItemService {
  constructor(
    @InjectRepository(CartItem) private itemRepo: Repository<CartItem>,
  ) {}

  async update(user: User, itemId: number, quantity: number) {
    const item = await this.itemRepo.findOne({
      where: { id: itemId, cart: { user: { id: user.id } } }, // must be THIS user's line
      relations: ['cart', 'cart.user'],
    });
    if (!item) throw new NotFoundException('Cart item not found');

    item.quantity = quantity;
    return this.itemRepo.save(item);
  }
}
