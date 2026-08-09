import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorators';
import { User } from '../users/entities/user.entity';
import { AddToCartService } from '../cart/services/add-to-cart.services';
import { GetCartService } from '../cart/services/get-cart.service';
import { UpdateCartItemService } from '../cart/services/update-cart-item.service';
import { RemoveCartItemService } from '../cart/services/remove-cart-item.service';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

@UseGuards(JwtAuthGuard)
@Controller('api/cart')
export class CartController {
  constructor(
    private readonly addToCartService: AddToCartService,
    private readonly getCartService: GetCartService,
    private readonly updateCartItemService: UpdateCartItemService,
    private readonly removeCartItemService: RemoveCartItemService,
  ) {}

  @Post()
  async addToCart(@CurrentUser() user: User, @Body() body: AddToCartDto) {
    const data = await this.addToCartService.addToCart(user, body);
    return { success: true, message: 'Item added to cart', data };
  }

  @Get()
  async getCart(@CurrentUser() user: User) {
    const data = await this.getCartService.getCart(user);
    return { success: true, message: 'Cart retrieved', data };
  }

  @Patch(':itemId')
  async updateItem(
    @CurrentUser() user: User,
    @Param('itemId', ParseIntPipe) itemId: number,
    @Body() body: UpdateCartItemDto,
  ) {
    const data = await this.updateCartItemService.update(
      user,
      itemId,
      body.quantity,
    );
    return { success: true, message: 'Cart item updated', data };
  }

  @Delete(':itemId')
  async removeItem(
    @CurrentUser() user: User,
    @Param('itemId', ParseIntPipe) itemId: number,
  ) {
    await this.removeCartItemService.remove(user, itemId);
    return { success: true, message: 'Item removed from cart' };
  }
}
