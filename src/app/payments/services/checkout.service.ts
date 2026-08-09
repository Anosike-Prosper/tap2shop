import { Injectable, BadRequestException } from '@nestjs/common';
import { GetCartService } from 'src/app/cart/services/get-cart.service';
import { InitializePaymentService } from './initialize-payment.service';
import { User } from 'src/app/users/entities/user.entity';

@Injectable()
export class CheckoutService {
  constructor(
    private getCartService: GetCartService,
    private initializePaymentService: InitializePaymentService,
  ) {}

  async checkout(user: User) {
    const cart = await this.getCartService.getCart(user);

    // 1. no empty checkouts
    if (!cart.items || cart.items.length === 0) {
      throw new BadRequestException('Your cart is empty');
    }

    // 2. add up every line: price × quantity
    const totalNaira = cart.items.reduce((sum, item) => {
      if (!item.product) {
        throw new BadRequestException(
          `Product in your cart is no longer available`,
        );
      }
      return sum + item.product.price * item.quantity;
    }, 0);

    // 3. reuse your payment initializer with the REAL total
    return this.initializePaymentService.initialize(user, totalNaira);
  }
}
