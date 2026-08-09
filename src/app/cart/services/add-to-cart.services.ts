import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cart } from '../entities/cart.entity';
import { CartItem } from '../entities/cart-item.entity';
import { Product } from 'src/app/products/entities/product.entity';
import { AddToCartDto } from '../dto/add-to-cart.dto';
import { User } from 'src/app/users/entities/user.entity';

@Injectable()
export class AddToCartService {
  constructor(
    @InjectRepository(Cart) private cartRepo: Repository<Cart>,
    @InjectRepository(CartItem) private itemRepo: Repository<CartItem>,
    @InjectRepository(Product) private productRepo: Repository<Product>,
  ) {}

  async addToCart(user: User, dto: AddToCartDto) {
    // 1. Does the toy even exist on the shelf?
    const product = await this.productRepo.findOne({
      where: { id: dto.productId },
    });
    if (!product) throw new NotFoundException('Product not found');

    // 2. Is there enough stock?
    if (dto.quantity > product.qty) {
      throw new BadRequestException('Not enough stock available');
    }

    // 3. Find this user's basket, or make a new empty one.
    let cart = await this.cartRepo.findOne({
      where: { user: { id: user.id } },
    });
    if (!cart) {
      cart = await this.cartRepo.save(this.cartRepo.create({ user }));
    }

    // 4. Is this toy ALREADY in the basket?
    let item = await this.itemRepo.findOne({
      where: { cart: { id: cart.id }, product: { id: product.id } },
    });

    if (item) {
      // already there → just add more
      item.quantity += dto.quantity;
    } else {
      // not there → new line
      item = this.itemRepo.create({ cart, product, quantity: dto.quantity });
    }

    return this.itemRepo.save(item);
  }
}
