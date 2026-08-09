import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cart } from '../entities/cart.entity';
import { CartItem } from '../entities/cart-item.entity';
import { User } from 'src/app/users/entities/user.entity';

@Injectable()
export class ClearCartService {
  constructor(
    @InjectRepository(Cart) private cartRepo: Repository<Cart>,
    @InjectRepository(CartItem) private itemRepo: Repository<CartItem>,
  ) {}

  async clear(user: User) {
    const cart = await this.cartRepo.findOne({
      where: { user: { id: user.id } },
      relations: ['items'],
    });
    if (cart && cart.items.length) {
      await this.itemRepo.remove(cart.items); // delete all lines
    }
  }
}
